import Breadcrumb from "@/components/Breadcrumb";
import CustomerLogoutButton from "@/components/account/LogoutButton";
import SiteContainer from "@/components/SiteContainer";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentCustomer } from "@/lib/customer-auth";

export default async function AccountPage() {
  const customer = await getCurrentCustomer();
  if (!customer) {
    redirect("/account/login");
  }

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Account" },
        ]}
      />
      <div className="bg-white min-h-[60vh] py-6">
        <SiteContainer>
          <h1 className="text-xl font-bold text-gray-900 uppercase tracking-wide mb-2">
            My Account
          </h1>
          <p className="text-gray-600 text-sm mb-8">
            Welcome back, {customer.firstName} {customer.lastName}
          </p>

          <div className="grid md:grid-cols-2 gap-6 max-w-2xl">
            <div className="border border-gray-200 p-6">
              <h2 className="font-bold text-gray-900 uppercase text-sm mb-4">Account Details</h2>
              <p className="text-sm text-gray-700 mb-1">
                <span className="text-gray-500">Name:</span> {customer.firstName} {customer.lastName}
              </p>
              <p className="text-sm text-gray-700">
                <span className="text-gray-500">Email:</span> {customer.email}
              </p>
            </div>

            <div className="border border-gray-200 p-6">
              <h2 className="font-bold text-gray-900 uppercase text-sm mb-4">Quick Links</h2>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/cart" className="text-[#1a56db] hover:underline">
                    View Cart
                  </Link>
                </li>
                <li>
                  <Link href="/account/wishlist" className="text-[#1a56db] hover:underline">
                    My Wishlist
                  </Link>
                </li>
                <li>
                  <Link href="/new-arrivals" className="text-[#1a56db] hover:underline">
                    New Arrivals
                  </Link>
                </li>
                <li>
                  <Link href="/banknotes" className="text-[#1a56db] hover:underline">
                    Shop Banknotes
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8">
            <CustomerLogoutButton />
          </div>
        </SiteContainer>
      </div>
    </>
  );
}
