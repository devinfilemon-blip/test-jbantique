import { notFound, redirect } from "next/navigation";
import BlogForm from "@/components/admin/BlogForm";
import AdminPageMeta from "@/components/admin/AdminPageMeta";
import { isAuthenticated } from "@/lib/auth";
import { getBlogPostById } from "@/lib/blogs";

export default async function AdminEditBlogPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!(await isAuthenticated())) {
    redirect("/admin");
  }

  const { id } = await params;
  const post = await getBlogPostById(id);

  if (!post) {
    notFound();
  }

  return (
    <div>
      <AdminPageMeta description="Update article content and publish settings" />
      <BlogForm post={post} />
    </div>
  );
}
