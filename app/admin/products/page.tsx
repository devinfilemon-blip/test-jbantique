import Link from "next/link";
import { redirect } from "next/navigation";
import AdminPageMeta from "@/components/admin/AdminPageMeta";
import ProductListManager from "@/components/admin/ProductListManager";
import { isAuthenticated } from "@/lib/auth";
import { getProducts } from "@/lib/products";

export default async function AdminProductsPage() {
  if (!(await isAuthenticated())) {
    redirect("/admin");
  }

  const products = await getProducts();

  return (
    <div>
      <AdminPageMeta description={`${products.length} total products`}>
        <Link
          href="/admin/products/new"
          className="rounded-lg bg-violet-600 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-violet-700"
        >
          + Add Product
        </Link>
      </AdminPageMeta>

      <ProductListManager products={products} />
    </div>
  );
}
