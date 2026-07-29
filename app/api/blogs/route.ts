import { NextResponse } from "next/server";
import { validateBlogInput } from "@/lib/admin-blog";
import { isAuthenticated } from "@/lib/auth";
import { createBlogPost, deleteBlogPosts, getBlogPosts } from "@/lib/blogs";
import type { BlogPostInput } from "@/lib/blog-types";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const publishedOnly = searchParams.get("published") === "true";
  const authed = await isAuthenticated();

  const posts = await getBlogPosts({
    publishedOnly: publishedOnly || !authed,
  });

  return NextResponse.json(posts);
}

export async function POST(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as BlogPostInput;
  const validationError = validateBlogInput(body);
  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }

  const post = await createBlogPost(body);
  return NextResponse.json(post, { status: 201 });
}

export async function DELETE(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as { ids?: string[] };
  const ids = body.ids?.filter((id) => typeof id === "string" && id.length > 0) ?? [];

  if (ids.length === 0) {
    return NextResponse.json({ error: "No posts selected" }, { status: 400 });
  }

  const count = await deleteBlogPosts(ids);
  return NextResponse.json({ success: true, count });
}
