import { redirect } from "next/navigation";
import { isAuthenticated } from "@/lib/auth";
import ProductForm from "@/components/admin/ProductForm";

export default async function NewProductPage() {
  if (!(await isAuthenticated())) {
    redirect("/admin");
  }

  return <ProductForm />;
}
