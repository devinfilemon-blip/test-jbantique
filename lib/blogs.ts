import { prisma } from "./db";
import type { BlogPost, BlogPostInput } from "./blog-types";
import { slugifyBlogTitle } from "./blog-types";

function rowToBlogPost(row: {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string | null;
  published: boolean;
  createdAt: Date;
  updatedAt: Date;
}): BlogPost {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    excerpt: row.excerpt,
    content: row.content,
    image: row.image ?? undefined,
    published: row.published,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

async function ensureUniqueSlug(baseSlug: string, excludeId?: string): Promise<string> {
  let slug = baseSlug || "post";
  let suffix = 1;

  while (true) {
    const existing = await prisma.blogPost.findUnique({ where: { slug } });
    if (!existing || existing.id === excludeId) return slug;
    suffix += 1;
    slug = `${baseSlug}-${suffix}`;
  }
}

export async function getBlogPosts(options?: { publishedOnly?: boolean }): Promise<BlogPost[]> {
  const rows = await prisma.blogPost.findMany({
    where: options?.publishedOnly ? { published: true } : undefined,
    orderBy: { createdAt: "desc" },
  });

  return rows.map(rowToBlogPost);
}

export async function getBlogPostBySlug(
  slug: string,
  options?: { publishedOnly?: boolean }
): Promise<BlogPost | null> {
  const row = await prisma.blogPost.findUnique({ where: { slug } });
  if (!row) return null;
  if (options?.publishedOnly && !row.published) return null;
  return rowToBlogPost(row);
}

export async function getBlogPostById(id: string): Promise<BlogPost | null> {
  const row = await prisma.blogPost.findUnique({ where: { id } });
  return row ? rowToBlogPost(row) : null;
}

export async function createBlogPost(input: BlogPostInput): Promise<BlogPost> {
  const baseSlug = slugifyBlogTitle(input.slug || input.title);
  const slug = await ensureUniqueSlug(baseSlug);

  const row = await prisma.blogPost.create({
    data: {
      id: crypto.randomUUID(),
      title: input.title.trim(),
      slug,
      excerpt: input.excerpt.trim(),
      content: input.content.trim(),
      image: input.image?.trim() || null,
      published: input.published ?? false,
    },
  });

  return rowToBlogPost(row);
}

export async function updateBlogPost(
  id: string,
  input: Partial<BlogPostInput>
): Promise<BlogPost | null> {
  const existing = await prisma.blogPost.findUnique({ where: { id } });
  if (!existing) return null;

  const nextSlug =
    input.slug !== undefined || input.title !== undefined
      ? await ensureUniqueSlug(
          slugifyBlogTitle(input.slug ?? input.title ?? existing.title),
          id
        )
      : existing.slug;

  try {
    const row = await prisma.blogPost.update({
      where: { id },
      data: {
        ...(input.title !== undefined ? { title: input.title.trim() } : {}),
        ...(input.slug !== undefined || input.title !== undefined ? { slug: nextSlug } : {}),
        ...(input.excerpt !== undefined ? { excerpt: input.excerpt.trim() } : {}),
        ...(input.content !== undefined ? { content: input.content.trim() } : {}),
        ...(input.image !== undefined ? { image: input.image.trim() || null } : {}),
        ...(input.published !== undefined ? { published: input.published } : {}),
      },
    });

    return rowToBlogPost(row);
  } catch {
    return null;
  }
}

export async function deleteBlogPost(id: string): Promise<boolean> {
  try {
    await prisma.blogPost.delete({ where: { id } });
    return true;
  } catch {
    return false;
  }
}

export async function deleteBlogPosts(ids: string[]): Promise<number> {
  if (ids.length === 0) return 0;

  const result = await prisma.blogPost.deleteMany({
    where: { id: { in: ids } },
  });

  return result.count;
}
