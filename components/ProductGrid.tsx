import type { Product } from "@/lib/types";
import ProductCard from "./ProductCard";

export default function ProductGrid({
  products,
  emptyMessage = "No products found.",
  variant = "compact",
}: {
  products: Product[];
  emptyMessage?: string;
  variant?: "compact" | "listing";
}) {
  if (products.length === 0) {
    return (
      <div className="text-center py-10 px-4 rounded-2xl border border-white/10 bg-black/30">
        <p className="text-white/60">{emptyMessage}</p>
      </div>
    );
  }

  const gridClass =
    variant === "listing"
      ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6 items-stretch"
      : "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 md:gap-5 items-stretch";

  return (
    <div className={gridClass}>
      {products.map((product) => (
        <div key={product.id} className="h-full min-w-0">
          <ProductCard product={product} variant={variant} />
        </div>
      ))}
    </div>
  );
}
