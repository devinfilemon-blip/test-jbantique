import { getProductSubcategorySlugs, getShopCategoryBySlug } from "./categories";
import type { ProductCategory, ProductInput } from "./types";

export function isValidSubcategory(category: ProductCategory, subcategory: string): boolean {
  const shop = getShopCategoryBySlug(subcategory);
  return shop?.productCategory === category;
}

export function validateProductInput(body: Partial<ProductInput>): string | null {
  if (!body.name?.trim()) return "Product name is required";
  if (body.price === undefined || Number.isNaN(body.price) || body.price < 0) {
    return "Valid price is required";
  }

  const subcategorySlugs = body.subcategories?.length
    ? body.subcategories
    : body.subcategory
      ? [body.subcategory]
      : [];

  if (subcategorySlugs.length === 0) {
    return "Select at least one shop category";
  }

  for (const slug of subcategorySlugs) {
    if (!getShopCategoryBySlug(slug)) {
      return `Invalid shop category: ${slug}`;
    }
  }

  if (!body.country?.trim()) return "Country is required";
  const hasImages = (body.images && body.images.length > 0) || body.image?.trim();
  if (!hasImages) return "At least one product image is required (URL or upload)";
  if (
    body.stock !== undefined &&
    (Number.isNaN(body.stock) || body.stock < 0 || !Number.isInteger(body.stock))
  ) {
    return "Stock must be a whole number of 0 or greater";
  }
  if (
    body.compareAtPrice !== undefined &&
    body.compareAtPrice !== null &&
    body.compareAtPrice <= (body.price ?? 0)
  ) {
    return "Compare-at price must be higher than selling price";
  }
  return null;
}

export function getValidatedSubcategories(body: Partial<ProductInput>): string[] {
  return getProductSubcategorySlugs({
    subcategory: body.subcategory ?? "",
    subcategories: body.subcategories,
  });
}
