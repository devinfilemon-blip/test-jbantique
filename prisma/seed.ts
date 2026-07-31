import { readFile } from "fs/promises";
import path from "path";
import { PrismaClient } from "../lib/generated/prisma";
import type { Order, Product } from "../lib/types";
import { slugifyProductName } from "../lib/types";
import type { Review } from "../lib/reviews";
import type { User } from "../lib/users";

const prisma = new PrismaClient();

async function readJson<T>(filename: string): Promise<T[]> {
  try {
    const filePath = path.join(process.cwd(), "data", filename);
    const data = await readFile(filePath, "utf-8");
    const parsed = JSON.parse(data);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function productImages(product: Product): string[] | null {
  if (product.images && product.images.length > 0) return product.images;
  if (product.image) return [product.image];
  return null;
}

async function seedProducts() {
  const products = await readJson<Product>("products.json");
  if (products.length === 0) return;

  for (const product of products) {
    const images = productImages(product);
    await prisma.product.upsert({
      where: { id: product.id },
      update: {},
      create: {
        id: product.id,
        name: product.name,
        slug: product.slug || slugifyProductName(product.name) || product.id,
        price: product.price,
        description: product.description,
        image: images?.[0] ?? product.image,
        images: images ? JSON.stringify(images) : null,
        country: product.country,
        category: product.category,
        subcategory: product.subcategory,
        year: product.year ?? "",
        rarity: product.rarity ?? "common",
        condition: product.condition ?? "excellent",
        compareAtPrice: product.compareAtPrice ?? null,
        featured: product.featured ?? false,
        isNewArrival: product.isNewArrival ?? false,
        isTrending: product.isTrending ?? false,
        stock: product.stock ?? (product.soldOut ? 0 : 1),
        soldOut: product.soldOut ?? false,
        createdAt: new Date(product.createdAt),
      },
    });
  }
  console.log(`Seeded ${products.length} products`);
}

async function seedOrders() {
  const orders = await readJson<Order>("orders.json");
  if (orders.length === 0) return;

  for (const order of orders) {
    await prisma.order.upsert({
      where: { id: order.id },
      update: {},
      create: {
        id: order.id,
        orderNumber: order.orderNumber,
        subtotal: order.subtotal,
        shipping: order.shipping,
        total: order.total,
        shippingAddress: JSON.stringify(order.shippingAddress),
        status: order.status,
        createdAt: new Date(order.createdAt),
        items: {
          create: order.items.map((item) => ({
            productId: item.productId,
            name: item.name,
            price: item.price,
            image: item.image,
            quantity: item.quantity,
          })),
        },
      },
    });
  }
  console.log(`Seeded ${orders.length} orders`);
}

async function seedUsers() {
  const users = await readJson<User>("users.json");
  if (users.length === 0) return;

  for (const user of users) {
    await prisma.user.upsert({
      where: { id: user.id },
      update: {},
      create: {
        id: user.id,
        email: user.email,
        passwordHash: user.passwordHash,
        firstName: user.firstName,
        lastName: user.lastName,
        createdAt: new Date(user.createdAt),
      },
    });
  }
  console.log(`Seeded ${users.length} users`);
}

async function seedReviews() {
  const reviews = await readJson<Review>("reviews.json");
  if (reviews.length === 0) return;

  for (const review of reviews) {
    await prisma.review.upsert({
      where: { id: review.id },
      update: {},
      create: {
        id: review.id,
        src: review.src,
        alt: review.alt,
        sortOrder: review.sortOrder,
        createdAt: new Date(review.createdAt),
      },
    });
  }
  console.log(`Seeded ${reviews.length} reviews`);
}

async function main() {
  await seedProducts();
  await seedOrders();
  await seedUsers();
  await seedReviews();
  console.log("Database seed complete.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
