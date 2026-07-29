import { redirect } from "next/navigation";
import BlogForm from "@/components/admin/BlogForm";
import AdminPageMeta from "@/components/admin/AdminPageMeta";
import { isAuthenticated } from "@/lib/auth";

export default async function AdminNewBlogPage() {
  if (!(await isAuthenticated())) {
    redirect("/admin");
  }

  return (
    <div>
      <AdminPageMeta description="Create a new article for the website blog" />
      <BlogForm />
    </div>
  );
}
