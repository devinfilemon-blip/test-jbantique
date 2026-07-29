import {
  deriveRarityFromPrice,
  getProductCondition,
  getProductRarity,
  parseYearFromName,
} from "./product-meta";
import { validateProductInput } from "./admin-product";
import { getProductSubcategorySlugs, productBelongsToCategory, productMatchesSubcategory, resolvePrimaryShopCategory } from "./categories";
import { prisma } from "./db";
import type { Product, ProductCategory, ProductInput } from "./types";
import type { Product as DbProduct } from "@/lib/generated/prisma";

function parseImages(value: string | null | undefined): string[] | undefined {
  if (!value) return undefined;
  try {
    const parsed = JSON.parse(value);
    if (!Array.isArray(parsed)) return undefined;
    return parsed.filter((v): v is string => typeof v === "string");
  } catch {
    return undefined;
  }
}

function stringifyImages(images: string[] | undefined | null): string | null {
  if (!images || images.length === 0) return null;
  return JSON.stringify(images);
}

function parseSubcategories(value: string | null | undefined): string[] | undefined {
  if (!value) return undefined;
  try {
    const parsed = JSON.parse(value);
    if (!Array.isArray(parsed)) return undefined;
    return parsed.filter((v): v is string => typeof v === "string" && v.length > 0);
  } catch {
    return undefined;
  }
}

function stringifySubcategories(subcategories: string[] | undefined | null): string | null {
  if (!subcategories || subcategories.length === 0) return null;
  return JSON.stringify([...new Set(subcategories)]);
}

function normalizeSubcategorySlugs(input: ProductInput): string[] {
  const slugs =
    input.subcategories?.filter((slug) => slug.trim().length > 0) ??
    (input.subcategory ? [input.subcategory] : []);
  return [...new Set(slugs.map((slug) => slug.trim()))];
}

function normalizeStoredProduct(p: Product): Product {
  const rawCondition = (p.condition as string | undefined) ?? "excellent";
  const condition = rawCondition === "mint" ? "excellent" : rawCondition;
  const images =
    p.images && p.images.length > 0
      ? p.images
      : p.image
        ? [p.image]
        : undefined;
  const stock =
    typeof p.stock === "number" && !Number.isNaN(p.stock)
      ? Math.max(0, Math.floor(p.stock))
      : p.soldOut
        ? 0
        : 1;

  return {
    ...p,
    subcategories: getProductSubcategorySlugs(p),
    year: p.year || parseYearFromName(p.name),
    rarity: p.rarity || deriveRarityFromPrice(p.price, p.featured),
    condition: condition as Product["condition"],
    image: images?.[0] ?? p.image,
    images: images && images.length > 1 ? images : undefined,
    stock,
    soldOut: stock <= 0,
    compareAtPrice:
      p.compareAtPrice && p.compareAtPrice > p.price ? p.compareAtPrice : undefined,
  };
}

function rowToProduct(row: DbProduct & { subcategories?: string | null }): Product {
  const imageList = parseImages(row.images) ?? (row.image ? [row.image] : []);
  const subcategories = parseSubcategories(row.subcategories);
  return normalizeStoredProduct({
    id: row.id,
    name: row.name,
    price: row.price,
    description: row.description,
    image: imageList[0] ?? row.image,
    images: imageList.length > 1 ? imageList : undefined,
    country: row.country,
    category: row.category as Product["category"],
    subcategory: row.subcategory,
    subcategories,
    year: row.year,
    rarity: row.rarity as Product["rarity"],
    condition: row.condition as Product["condition"],
    compareAtPrice: row.compareAtPrice ?? undefined,
    featured: row.featured,
    isNewArrival: row.isNewArrival,
    isTrending: row.isTrending,
    stock: row.stock,
    soldOut: row.soldOut,
    createdAt: row.createdAt.toISOString(),
  });
}

function normalizeProductInput(input: ProductInput): Omit<Product, "id" | "createdAt"> {
  const featured = input.featured ?? false;
  const price = input.price;
  const imageList =
    input.images && input.images.length > 0
      ? input.images.map((img) => img.trim()).filter(Boolean)
      : input.image?.trim()
        ? [input.image.trim()]
        : [];
  const primaryImage = imageList[0] ?? "";
  const stock =
    typeof input.stock === "number" && !Number.isNaN(input.stock)
      ? Math.max(0, Math.floor(input.stock))
      : input.soldOut
        ? 0
        : 1;

  const subcategorySlugs = normalizeSubcategorySlugs(input);
  const primary = resolvePrimaryShopCategory(subcategorySlugs);

  return {
    name: input.name.trim(),
    price,
    description: input.description.trim(),
    image: primaryImage,
    images: imageList.length > 1 ? imageList : undefined,
    country: input.country.trim(),
    category: primary?.category ?? input.category,
    subcategory: primary?.subcategory ?? input.subcategory,
    subcategories: subcategorySlugs,
    year: input.year?.trim() || parseYearFromName(input.name),
    rarity: input.rarity ?? deriveRarityFromPrice(price, featured),
    condition: input.condition ?? "excellent",
    compareAtPrice:
      input.compareAtPrice && input.compareAtPrice > price
        ? input.compareAtPrice
        : undefined,
    featured,
    isNewArrival: input.isNewArrival ?? false,
    isTrending: input.isTrending ?? false,
    stock,
    soldOut: stock <= 0,
  };
}

function toDbProductData(data: Omit<Product, "id" | "createdAt">) {
  const imageList =
    data.images && data.images.length > 0
      ? data.images
      : data.image
        ? [data.image]
        : [];

  return {
    name: data.name,
    price: data.price,
    description: data.description,
    image: data.image,
    images: stringifyImages(imageList),
    country: data.country,
    category: data.category,
    subcategory: data.subcategory,
    subcategories: stringifySubcategories(data.subcategories),
    year: data.year,
    rarity: data.rarity,
    condition: data.condition,
    compareAtPrice: data.compareAtPrice ?? null,
    featured: data.featured,
    isNewArrival: data.isNewArrival,
    isTrending: data.isTrending ?? false,
    stock: data.stock ?? 1,
    soldOut: data.soldOut ?? false,
  };
}

export async function getProducts(): Promise<Product[]> {
  try {
    console.log("[PRODUCTS] Starting getProducts");

    const rows = await prisma.product.findMany({
      orderBy: { createdAt: "desc" },
    });

    console.log("[PRODUCTS] Query successful");
    console.log("[PRODUCTS] Rows found:", rows.length);

    const products = rows.map((row) => {
      try {
        return rowToProduct(row);
      } catch (error) {
        console.error("[PRODUCTS] rowToProduct failed for ID:", row.id);
        console.error(error);
        throw error;
      }
    });

    console.log("[PRODUCTS] Mapping successful");
    console.log("[PRODUCTS] Products returned:", products.length);

    return products;
  } catch (error) {
    console.error("[PRODUCTS] ERROR:", error);
    throw error;
  }
}

export async function getProductById(id: string): Promise<Product | undefined> {
  const row = await prisma.product.findUnique({ where: { id } });
  return row ? rowToProduct(row) : undefined;
}

export async function createProduct(input: ProductInput): Promise<Product> {
  const normalized = normalizeProductInput(input);
  const row = await prisma.product.create({
    data: {
      id: crypto.randomUUID(),
      ...toDbProductData(normalized),
    },
  });
  return rowToProduct(row);
}

export async function updateProduct(
  id: string,
  input: Partial<ProductInput>
): Promise<Product | null> {
  const existing = await prisma.product.findUnique({ where: { id } });
  if (!existing) return null;

  const merged = normalizeProductInput({
    name: input.name ?? existing.name,
    price: input.price ?? existing.price,
    description: input.description ?? existing.description,
    image: input.image ?? existing.image,
    images: input.images ?? parseImages(existing.images) ?? undefined,
    country: input.country ?? existing.country,
    category: (input.category ?? existing.category) as ProductInput["category"],
    subcategory: input.subcategory ?? existing.subcategory,
    subcategories:
      input.subcategories ??
      parseSubcategories((existing as DbProduct & { subcategories?: string | null }).subcategories),
    year: input.year ?? existing.year,
    rarity: (input.rarity ?? existing.rarity) as ProductInput["rarity"],
    condition: (input.condition ?? existing.condition) as ProductInput["condition"],
    compareAtPrice: input.compareAtPrice ?? existing.compareAtPrice ?? undefined,
    featured: input.featured ?? existing.featured,
    isNewArrival: input.isNewArrival ?? existing.isNewArrival,
    isTrending: input.isTrending ?? existing.isTrending,
    stock: input.stock ?? existing.stock,
    soldOut: input.soldOut ?? existing.soldOut,
  });

  const row = await prisma.product.update({
    where: { id },
    data: toDbProductData(merged),
  });
  return rowToProduct(row);
}

export async function deleteProduct(id: string): Promise<boolean> {
  try {
    await prisma.product.delete({ where: { id } });
    return true;
  } catch {
    return false;
  }
}

export async function deleteProducts(ids: string[]): Promise<number> {
  if (ids.length === 0) return 0;

  const result = await prisma.product.deleteMany({
    where: { id: { in: ids } },
  });

  return result.count;
}

export async function upsertProductFromImport(
  input: ProductInput & { id?: string }
): Promise<"created" | "updated"> {
  const normalized = normalizeProductInput(input);

  if (input.id) {
    const existing = await prisma.product.findUnique({ where: { id: input.id } });
    if (existing) {
      await prisma.product.update({
        where: { id: input.id },
        data: toDbProductData(normalized),
      });
      return "updated";
    }

    await prisma.product.create({
      data: {
        id: input.id,
        ...toDbProductData(normalized),
      },
    });
    return "created";
  }

  await prisma.product.create({
    data: {
      id: crypto.randomUUID(),
      ...toDbProductData(normalized),
    },
  });
  return "created";
}

export async function importProducts(
  items: (ProductInput & { id?: string })[]
): Promise<{ created: number; updated: number; errors: string[] }> {
  let created = 0;
  let updated = 0;
  const errors: string[] = [];

  for (let index = 0; index < items.length; index += 1) {
    const item = items[index];
    const label = item.name?.trim() || item.id || `Row ${index + 1}`;
    const validationError = validateProductInput(item);

    if (validationError) {
      errors.push(`${label}: ${validationError}`);
      continue;
    }

    try {
      const action = await upsertProductFromImport(item);
      if (action === "created") created += 1;
      else updated += 1;
    } catch {
      errors.push(`${label}: Failed to save product`);
    }
  }

  return { created, updated, errors };
}

export interface ProductFilter {
  category?: ProductCategory;
  subcategory?: string;
  country?: string;
  search?: string;
  featured?: boolean;
  isNewArrival?: boolean;
  isTrending?: boolean;
  rarity?: string;
  condition?: string;
  maxPrice?: number;
}

export function filterProducts(products: Product[], filter: ProductFilter): Product[] {
  return products.filter((p) => {
    if (filter.category && !productBelongsToCategory(p, filter.category)) return false;
    if (filter.subcategory && !productMatchesSubcategory(p, filter.subcategory)) return false;
    if (filter.country && p.country.toLowerCase() !== filter.country.toLowerCase()) return false;
    if (filter.featured !== undefined && p.featured !== filter.featured) return false;
    if (filter.isNewArrival !== undefined && p.isNewArrival !== filter.isNewArrival) return false;
    if (filter.isTrending !== undefined && p.isTrending !== filter.isTrending) return false;
    if (filter.rarity && filter.rarity !== "all" && getProductRarity(p) !== filter.rarity) return false;
    if (filter.condition && filter.condition !== "all" && getProductCondition(p) !== filter.condition) return false;
    if (filter.maxPrice !== undefined && p.price > filter.maxPrice) return false;
    if (filter.search) {
      const q = filter.search.toLowerCase();
      const match =
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.country.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q);
      if (!match) return false;
    }
    return true;
  });
}

export function getTrendingProducts(products: Product[]): Product[] {
  const trending = products.filter((p) => p.isTrending);
  if (trending.length > 0) return trending.slice(0, 12);
  return products.filter((p) => p.featured).slice(0, 12);
}

export function getRelatedProducts(
  products: Product[],
  productId: string,
  limit = 6
): Product[] {
  const source = products.find((p) => p.id === productId);
  const available = products.filter((p) => p.id !== productId && !p.soldOut);

  if (!source) return available.slice(0, limit);

  const sameCategory = available.filter((p) => p.category === source.category);
  if (sameCategory.length >= limit) return sameCategory.slice(0, limit);

  const sameCountry = available.filter(
    (p) => p.category !== source.category && p.country === source.country
  );
  const combined = [...sameCategory];
  for (const product of sameCountry) {
    if (combined.length >= limit) break;
    if (!combined.some((p) => p.id === product.id)) combined.push(product);
  }
  for (const product of available) {
    if (combined.length >= limit) break;
    if (!combined.some((p) => p.id === product.id)) combined.push(product);
  }
  return combined.slice(0, limit);
}

export function getUniqueCountries(products: Product[]): string[] {
  return [...new Set(products.map((p) => p.country))].sort();
}
