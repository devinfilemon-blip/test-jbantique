export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image?: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export type BlogPostInput = Pick<BlogPost, "title" | "slug" | "excerpt" | "content"> & {
  image?: string;
  published?: boolean;
};

export function slugifyBlogTitle(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}
