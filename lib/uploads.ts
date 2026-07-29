import { existsSync } from "fs";
import path from "path";

export const UPLOAD_FOLDERS = ["products", "blog", "reviews"] as const;
export type UploadFolder = (typeof UPLOAD_FOLDERS)[number];

const CONTENT_TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
};

export function getUploadContentType(filepath: string): string {
  return CONTENT_TYPES[path.extname(filepath).toLowerCase()] ?? "application/octet-stream";
}

/** Persistent upload directory (survives standalone builds better than public/). */
export function getUploadStorageRoot(): string {
  if (process.env.UPLOAD_STORAGE_DIR) {
    return path.resolve(process.env.UPLOAD_STORAGE_DIR);
  }

  const cwd = process.cwd();

  if (existsSync(path.join(cwd, "server.js"))) {
    return path.join(cwd, "storage", "uploads");
  }

  return path.join(cwd, "storage", "uploads");
}

export function getUploadDir(folder: UploadFolder): string {
  return path.join(getUploadStorageRoot(), folder);
}

export function getUploadPublicPath(folder: UploadFolder, filename: string): string {
  return `/uploads/${folder}/${filename}`;
}

function isSafeUploadSegments(segments: string[]): segments is [UploadFolder, ...string[]] {
  if (segments.length < 2) return false;
  if (segments.some((segment) => !segment || segment.includes("..") || segment.includes("/") || segment.includes("\\"))) {
    return false;
  }
  return UPLOAD_FOLDERS.includes(segments[0] as UploadFolder);
}

/** Resolve an on-disk upload path from URL segments like ["products", "uuid.png"]. */
export function resolveUploadFilePath(segments: string[]): string | null {
  if (!isSafeUploadSegments(segments)) return null;

  const storagePath = path.join(getUploadStorageRoot(), ...segments);
  if (existsSync(storagePath)) return storagePath;

  const cwd = process.cwd();
  const legacyRoots = [
    path.join(cwd, "public", "uploads"),
    path.join(cwd, ".next", "standalone", "public", "uploads"),
  ];

  if (existsSync(path.join(cwd, "server.js"))) {
    legacyRoots.push(path.join(cwd, "public", "uploads"));
  }

  for (const root of legacyRoots) {
    const legacyPath = path.join(root, ...segments);
    if (existsSync(legacyPath)) return legacyPath;
  }

  return null;
}
