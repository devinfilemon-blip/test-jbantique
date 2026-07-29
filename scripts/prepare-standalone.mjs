import { cpSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const standaloneDir = join(root, ".next", "standalone");

if (!existsSync(standaloneDir)) {
  console.log("Standalone output not found, skipping asset copy.");
  process.exit(0);
}

cpSync(join(root, "public"), join(standaloneDir, "public"), { recursive: true });
cpSync(join(root, ".next", "static"), join(standaloneDir, ".next", "static"), {
  recursive: true,
});

const storageRoot = join(root, "storage", "uploads");
const legacyPublicUploads = join(root, "public", "uploads");

for (const folder of ["products", "blog", "reviews"]) {
  mkdirSync(join(storageRoot, folder), { recursive: true });
}

if (existsSync(legacyPublicUploads)) {
  cpSync(legacyPublicUploads, storageRoot, { recursive: true });
}

const standaloneStorage = join(standaloneDir, "storage", "uploads");
cpSync(storageRoot, standaloneStorage, { recursive: true });

// Custom Prisma output path is not always included in the standalone trace.
const prismaClient = join(root, "lib", "generated", "prisma");
if (existsSync(prismaClient)) {
  cpSync(prismaClient, join(standaloneDir, "lib", "generated", "prisma"), {
    recursive: true,
  });
  console.log("Prisma client copied to standalone.");
}

console.log("Standalone assets copied.");
