import { redirect } from "next/navigation";
import AdminPageMeta from "@/components/admin/AdminPageMeta";
import { isAuthenticated } from "@/lib/auth";
import { getReviews } from "@/lib/reviews";
import ReviewManager from "@/components/admin/ReviewManager";

export default async function AdminReviewsPage() {
  if (!(await isAuthenticated())) {
    redirect("/admin");
  }

  const reviews = await getReviews();

  return (
    <div>
      <AdminPageMeta description="Manage WhatsApp / message screenshot images for the homepage review carousel" />

      <ReviewManager initialReviews={reviews} />
    </div>
  );
}
