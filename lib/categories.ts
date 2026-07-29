import type { ProductCategory } from "./types";

export interface CategoryItem {
  slug: string;
  label: string;
  href: string;
  hasChildren?: boolean;
}

export interface SubcategoryItem {
  slug: string;
  label: string;
}

export interface ShopCategory extends CategoryItem {
  productCategory: ProductCategory;
}

export const SHOP_CATEGORIES: ShopCategory[] = [
  {
    slug: "world-banknotes",
    label: "World Banknotes",
    productCategory: "banknotes",
    href: "/banknotes?subcategory=world-banknotes",
  },
  {
    slug: "world-coins",
    label: "World Coins",
    productCategory: "coins",
    href: "/coins?subcategory=world-coins",
  },
  {
    slug: "indian-coins",
    label: "Indian Coins",
    productCategory: "coins",
    href: "/coins?subcategory=indian-coins",
  },
  {
    slug: "british-indian-coins",
    label: "British Indian Coins",
    productCategory: "coins",
    href: "/coins?subcategory=british-indian-coins",
  },
  {
    slug: "polymer-banknotes",
    label: "Polymer Banknotes",
    productCategory: "banknotes",
    href: "/banknotes?subcategory=polymer-banknotes",
  },
  {
    slug: "rare-coins",
    label: "Rare Coins",
    productCategory: "coins",
    href: "/coins?subcategory=rare-coins",
  },
  {
    slug: "sets",
    label: "Sets",
    productCategory: "coins",
    href: "/coins?subcategory=sets",
  },
  {
    slug: "bundles",
    label: "Bundles",
    productCategory: "banknotes",
    href: "/banknotes?subcategory=bundles",
  },
  {
    slug: "indian-banknotes",
    label: "Indian Banknotes",
    productCategory: "banknotes",
    href: "/banknotes?subcategory=indian-banknotes",
  },
  {
    slug: "fancy-banknotes",
    label: "Fancy Banknotes",
    productCategory: "banknotes",
    href: "/banknotes?subcategory=fancy-banknotes",
  },
  {
    slug: "accessories",
    label: "Accessories",
    productCategory: "accessories",
    href: "/accessories",
  },
];

export const CATEGORIES: CategoryItem[] = SHOP_CATEGORIES.map(
  ({ slug, label, href }) => ({ slug, label, href })
);

export const HOME_SIDEBAR_CATEGORIES = CATEGORIES;
export const SIDEBAR_CATEGORIES = CATEGORIES;

export function getSubcategories(category: ProductCategory): SubcategoryItem[] {
  if (category === "accessories") {
    return [{ slug: "accessories", label: "Accessories" }];
  }

  return SHOP_CATEGORIES.filter((c) => c.productCategory === category).map(
    ({ slug, label }) => ({ slug, label })
  );
}

export function getShopCategoryLabel(slug: string): string | undefined {
  return SHOP_CATEGORIES.find((c) => c.slug === slug)?.label;
}

export function getShopCategoryBySlug(slug: string): ShopCategory | undefined {
  return SHOP_CATEGORIES.find((c) => c.slug === slug);
}

export function resolveShopCategory(slug: string): {
  category: ProductCategory;
  subcategory: string;
} | null {
  const shop = getShopCategoryBySlug(slug);
  if (!shop) return null;
  return {
    category: shop.productCategory,
    subcategory: shop.slug,
  };
}

export function getProductSubcategorySlugs(product: {
  subcategory: string;
  subcategories?: string[];
}): string[] {
  if (product.subcategories?.length) {
    return [...new Set(product.subcategories)];
  }
  return product.subcategory ? [product.subcategory] : [];
}

export function productBelongsToCategory(
  product: { subcategory: string; subcategories?: string[] },
  category: ProductCategory
): boolean {
  return getProductSubcategorySlugs(product).some((slug) => {
    const shop = getShopCategoryBySlug(slug);
    return shop?.productCategory === category;
  });
}

export function productMatchesSubcategory(
  product: { subcategory: string; subcategories?: string[] },
  slug: string
): boolean {
  return getProductSubcategorySlugs(product).includes(slug);
}

export function resolvePrimaryShopCategory(slugs: string[]): {
  category: ProductCategory;
  subcategory: string;
} | null {
  const first = slugs.find((slug) => getShopCategoryBySlug(slug));
  if (!first) return null;
  return resolveShopCategory(first);
}
