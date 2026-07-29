import { filterProducts, getProducts } from "@/lib/products";
import { getSubcategories } from "@/lib/categories";
import Breadcrumb from "./Breadcrumb";
import SiteContainer from "./SiteContainer";
import ProductListing from "./products/ProductListing";
import type { ProductCategory } from "@/lib/types";

export default async function CategoryPage({
  category,
  title,
  description,
  searchParams,
}: {
  category: ProductCategory;
  title: string;
  description: string;
  searchParams: Promise<{ subcategory?: string; country?: string }>;
}) {
  const params = await searchParams;
  const products = await getProducts();
  const categoryProducts = filterProducts(products, { category });
  const subcategories = getSubcategories(category);
  const activeSub = subcategories.find((s) => s.slug === params.subcategory);
  const pageTitle = activeSub ? activeSub.label : title;
  const breadcrumbLabel = activeSub
    ? activeSub.label.toLowerCase()
    : title.toLowerCase();

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: breadcrumbLabel },
        ]}
      />

      <div className="banknote-section-bg min-h-[60vh]">
        <SiteContainer className="py-4 md:py-6">
          <ProductListing
            products={categoryProducts}
            title={pageTitle}
            description={description}
            defaultCategory={category}
            subcategories={subcategories}
            showCategoryFilter={false}
            initialSubcategory={params.subcategory ?? ""}
            initialCountry={params.country ?? ""}
          />
        </SiteContainer>
      </div>
    </>
  );
}
