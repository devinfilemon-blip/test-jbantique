import Link from "next/link";
import { redirect } from "next/navigation";
import AdminPageMeta from "@/components/admin/AdminPageMeta";
import BlogListManager from "@/components/admin/BlogListManager";
import { isAuthenticated } from "@/lib/auth";
import { getBlogPosts } from "@/lib/blogs";

export default async function AdminBlogPage() {
  if (!(await isAuthenticated())) {
    redirect("/admin");
  }

  const posts = await getBlogPosts();

  return (
    <div>
      <AdminPageMeta description={`${posts.length} total posts`}>
        <Link
          href="/admin/blog/new"
          className="rounded-lg bg-violet-600 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-violet-700"
        >
          + New Post
        </Link>
      </AdminPageMeta>

      <BlogListManager posts={posts} />
    </div>
  );
}
