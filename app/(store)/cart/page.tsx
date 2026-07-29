import { Suspense } from "react";
import { getProductById, getProducts, getRelatedProducts } from "@/lib/products";
import CartPageContent from "@/components/cart/CartPageContent";

export default async function CartPage({
  searchParams,
}: {
  searchParams: Promise<{ added?: string }>;
}) {
  const { added } = await searchParams;
  const products = await getProducts();
  const addedProduct = added ? await getProductById(added) : undefined;
  const relatedProducts = added
    ? getRelatedProducts(products, added, 6)
    : [];

  return (
    <Suspense>
      <CartPageContent
        relatedProducts={relatedProducts}
        addedProductName={addedProduct?.name}
      />
    </Suspense>
  );
}
