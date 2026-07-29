import type { Product } from "@/lib/types";
import ProductGrid from "./ProductGrid";
import SiteContainer from "./SiteContainer";

export default function ProductSection({
  title,
  subtitle,
  products,
  emptyMessage,
  showAllLink,
  showAllLabel = "More Items",
}: {
  title: string;
  subtitle?: string;
  products: Product[];
  emptyMessage?: string;
  showAllLink?: string;
  showAllLabel?: string;
}) {
  if (products.length === 0 && !emptyMessage) return null;

  return (
    <section className="banknote-section-bg py-6 sm:py-8 md:py-10">
      <SiteContainer>
        <div className="text-center pb-5 md:pb-6">
          <h2 className="text-white text-xl sm:text-2xl md:text-3xl font-bold tracking-wide px-2">
            {title}
          </h2>
          {subtitle && (
            <p className="text-[#0081ff] text-base md:text-lg font-medium mt-2 tracking-wide">
              {subtitle}
            </p>
          )}
          <div className="w-16 h-1 bg-[#FFD700] mx-auto mt-4 rounded-full" />
        </div>
        <ProductGrid products={products} emptyMessage={emptyMessage} />
        {showAllLink && products.length > 0 && (
          <div className="text-center mt-6">
            <a
              href={showAllLink}
              className="inline-block bg-[#ffe000] hover:bg-[#0046be] text-[#191919] hover:text-white text-sm font-semibold uppercase tracking-wide px-8 py-3 rounded-md transition-all duration-200"
            >
              {showAllLabel}
            </a>
          </div>
        )}
      </SiteContainer>
    </section>
  );
}
