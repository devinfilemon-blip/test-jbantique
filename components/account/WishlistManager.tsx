import Link from "next/link";
import ProductGrid from "@/components/ProductGrid";
import type { Product } from "@/lib/types";

export default function WishlistManager({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return (
      <div className="rounded-xl border border-gray-200 bg-gray-50 p-8 text-center">
        <p className="text-gray-700 font-medium">Your wishlist is empty.</p>
        <p className="text-gray-500 text-sm mt-2">
          Tap the heart icon on any product to save it here.
        </p>
        <Link
          href="/new-arrivals"
          className="inline-block mt-5 rounded-md bg-[#1a56db] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1446b8] transition-colors"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return <ProductGrid products={products} variant="listing" />;
}
