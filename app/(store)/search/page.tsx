import { getProducts } from "@/lib/products";
import Breadcrumb from "@/components/Breadcrumb";
import SiteContainer from "@/components/SiteContainer";
import ProductListing from "@/components/products/ProductListing";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const products = await getProducts();

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Search" },
        ]}
      />
      <div className="banknote-section-bg min-h-[60vh]">
        <SiteContainer className="py-4 md:py-6">
          <ProductListing
            products={products}
            title={q ? `Search: "${q}"` : "All Products"}
            description="Discover rare coins and notes from around the world"
            showCategoryFilter
            initialSearch={q ?? ""}
          />
        </SiteContainer>
      </div>
    </>
  );
}
