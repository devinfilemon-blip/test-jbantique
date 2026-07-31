import { PrismaClient } from "@/lib/generated/prisma";

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient | undefined };

function withHostingerSafeUrl(url: string): string {
  // Hostinger shared Node plans have low process/thread limits.
  // Keep the Prisma pool tiny so the query engine is less likely to panic.
  if (url.includes("connection_limit=")) return url;
  return `${url}${url.includes("?") ? "&" : "?"}connection_limit=1&pool_timeout=20`;
}

function createPrismaClient() {
  const url = process.env.DATABASE_URL;
  if (!url) return new PrismaClient();

  return new PrismaClient({
    datasources: {
      db: { url: withHostingerSafeUrl(url) },
    },
  });
}

function getPrismaClient(): PrismaClient {
  const cached = globalForPrisma.prisma;

  // Recreate the client when Prisma schema changes during dev (e.g. new models).
  if (cached && "blogPost" in cached && "wishlistItem" in cached) {
    return cached;
  }

  const client = createPrismaClient();
  globalForPrisma.prisma = client;
  return client;
}

export const prisma = getPrismaClient();
