import type { BlogPostInput } from "./blog-types";
import { slugifyBlogTitle } from "./blog-types";

export function validateBlogInput(body: Partial<BlogPostInput>): string | null {
  if (!body.title?.trim()) return "Title is required";
  if (!body.excerpt?.trim()) return "Excerpt is required";
  if (!body.content?.trim()) return "Content is required";

  const slug = slugifyBlogTitle(body.slug?.trim() || body.title.trim());
  if (!slug) return "A valid URL slug is required";

  return null;
}
