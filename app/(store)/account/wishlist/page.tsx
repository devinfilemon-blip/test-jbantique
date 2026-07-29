import Breadcrumb from "@/components/Breadcrumb";
import WishlistManager from "@/components/account/WishlistManager";
import SiteContainer from "@/components/SiteContainer";
import { redirect } from "next/navigation";
import { getCurrentCustomer } from "@/lib/customer-auth";
import { getWishlistProducts } from "@/lib/wishlists";

export default async function WishlistPage() {
  const customer = await getCurrentCustomer();
  if (!customer) {
    redirect("/account/login?returnTo=/account/wishlist");
  }

  const products = await getWishlistProducts(customer.id);

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Account", href: "/account" },
          { label: "Wishlist" },
        ]}
      />
      <div className="bg-white min-h-[60vh] py-6">
        <SiteContainer>
          <h1 className="text-xl font-bold text-gray-900 uppercase tracking-wide mb-2">
            My Wishlist
          </h1>
          <p className="text-gray-600 text-sm mb-8">
            {products.length} saved item{products.length === 1 ? "" : "s"}
          </p>
          <WishlistManager products={products} />
        </SiteContainer>
      </div>
    </>
  );
}
