import { getProductById } from "./products";
import { prisma } from "./db";
import type { Product } from "./types";

export async function getWishlistProductIds(userId: string): Promise<string[]> {
  const rows = await prisma.wishlistItem.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    select: { productId: true },
  });
  return rows.map((row) => row.productId);
}

export async function getWishlistProducts(userId: string): Promise<Product[]> {
  const productIds = await getWishlistProductIds(userId);
  const products = await Promise.all(productIds.map((id) => getProductById(id)));
  return products.filter((product): product is Product => product !== undefined);
}

export async function isProductInWishlist(
  userId: string,
  productId: string
): Promise<boolean> {
  const row = await prisma.wishlistItem.findUnique({
    where: {
      userId_productId: { userId, productId },
    },
    select: { id: true },
  });
  return row !== null;
}

export async function addToWishlist(userId: string, productId: string): Promise<boolean> {
  const product = await getProductById(productId);
  if (!product) return false;

  await prisma.wishlistItem.upsert({
    where: {
      userId_productId: { userId, productId },
    },
    update: {},
    create: {
      userId,
      productId,
    },
  });

  return true;
}

export async function removeFromWishlist(
  userId: string,
  productId: string
): Promise<boolean> {
  try {
    await prisma.wishlistItem.delete({
      where: {
        userId_productId: { userId, productId },
      },
    });
    return true;
  } catch {
    return false;
  }
}
