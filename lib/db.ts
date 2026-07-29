import { PrismaClient } from "@/lib/generated/prisma";

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient | undefined };

function createPrismaClient() {
  return new PrismaClient();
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
