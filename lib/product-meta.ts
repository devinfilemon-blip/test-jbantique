import type { Product, ProductCondition, ProductRarity } from "./types";

export type Rarity = ProductRarity;
export type Condition = ProductCondition;
export type SortOption = "price-asc" | "price-desc" | "name-asc" | "name-desc" | "date-desc" | "date-asc";

export const RARITIES: { value: Rarity | "all"; label: string }[] = [
  { value: "all", label: "All Rarities" },
  { value: "common", label: "Common" },
  { value: "uncommon", label: "Uncommon" },
  { value: "rare", label: "Rare" },
  { value: "very-rare", label: "Very Rare" },
  { value: "extremely-rare", label: "Extremely Rare" },
];

export const CONDITIONS: { value: Condition | "all"; label: string }[] = [
  { value: "all", label: "All Conditions" },
  { value: "excellent", label: "Excellent" },
  { value: "very-good", label: "Very Good" },
  { value: "good", label: "Good" },
  { value: "fair", label: "Fair" },
];

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name-asc", label: "Name: A to Z" },
  { value: "name-desc", label: "Name: Z to A" },
  { value: "date-desc", label: "Newest First" },
  { value: "date-asc", label: "Oldest First" },
];

function hashId(id: string): number {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  return h;
}

export function deriveRarityFromPrice(price: number, featured = false): Rarity {
  if (featured && price >= 3000) return "extremely-rare";
  if (price >= 5000) return "very-rare";
  if (price >= 2500) return "rare";
  if (price >= 1000) return "uncommon";
  return "common";
}

export function getProductRarity(product: Product): Rarity {
  if (product.rarity) return product.rarity;
  return deriveRarityFromPrice(product.price, product.featured);
}

export function getProductCondition(product: Product): Condition {
  const raw = (product.condition as string | undefined) ?? "excellent";
  if (raw === "mint") return "excellent";
  return raw as Condition;
}

export function getProductImages(product: Product): string[] {
  if (product.images && product.images.length > 0) return product.images;
  return product.image ? [product.image] : [];
}

export function getProductRating(product: Product): { score: number; reviews: number } {
  const h = hashId(product.id);
  const score = 4.2 + (h % 8) / 10;
  const reviews = 24 + (h % 200);
  return { score: Math.round(score * 10) / 10, reviews };
}

export function parseYearFromName(name: string): string {
  const match = name.match(/\b(1[0-9]{3}|20[0-9]{2})\b/);
  return match?.[1] ?? "";
}

export function getProductYear(product: Product): string {
  if (product.year) return product.year;
  const fromName = parseYearFromName(product.name);
  if (fromName) return fromName;
  return new Date(product.createdAt).getFullYear().toString();
}

export function getOriginalPrice(product: Product): number | null {
  if (product.soldOut) return null;
  if (product.compareAtPrice && product.compareAtPrice > product.price) {
    return product.compareAtPrice;
  }
  return null;
}

export function isRareProduct(product: Product): boolean {
  const rarity = getProductRarity(product);
  return rarity === "rare" || rarity === "very-rare" || rarity === "extremely-rare";
}

export function sortProducts(products: Product[], sort: SortOption): Product[] {
  const sorted = [...products];
  switch (sort) {
    case "price-asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "name-asc":
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    case "name-desc":
      return sorted.sort((a, b) => b.name.localeCompare(a.name));
    case "date-asc":
      return sorted.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    case "date-desc":
    default:
      return sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
}

const PRICE_FILTER_CEILING = 10000;

export function getMaxPrice(products: Product[]): number {
  if (products.length === 0) return PRICE_FILTER_CEILING;
  const max = Math.max(...products.map((p) => p.price));
  const computed = Math.ceil(max / 1000) * 1000 || PRICE_FILTER_CEILING;
  return Math.max(computed, PRICE_FILTER_CEILING);
}
