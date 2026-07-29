import { filterProducts, getProducts } from "@/lib/products";
import Breadcrumb from "@/components/Breadcrumb";
import SiteContainer from "@/components/SiteContainer";
import ProductListing from "@/components/products/ProductListing";

export default async function NewArrivalsPage() {
  const products = await getProducts();
  const newArrivals = filterProducts(products, { isNewArrival: true });

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "New Arrivals" },
        ]}
      />
      <div className="banknote-section-bg min-h-[60vh]">
        <SiteContainer className="py-4 md:py-6">
          <ProductListing
            products={newArrivals}
            title="New Arrivals"
            description="World Banknotes, Coins Newly Listed Everyday!"
            showCategoryFilter
          />
        </SiteContainer>
      </div>
    </>
  );
}
