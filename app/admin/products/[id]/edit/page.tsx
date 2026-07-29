import { notFound, redirect } from "next/navigation";
import { isAuthenticated } from "@/lib/auth";
import { getProductById } from "@/lib/products";
import ProductForm from "@/components/admin/ProductForm";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!(await isAuthenticated())) {
    redirect("/admin");
  }

  const { id } = await params;
  const product = await getProductById(id);
  if (!product) notFound();

  return <ProductForm product={product} />;
}
