import { Suspense } from "react";
import Breadcrumb from "@/components/Breadcrumb";
import RegisterForm from "@/components/account/RegisterForm";
import SiteContainer from "@/components/SiteContainer";
import { redirect } from "next/navigation";
import { isCustomerAuthenticated } from "@/lib/customer-auth";

export default async function RegisterPage() {
  if (await isCustomerAuthenticated()) {
    redirect("/account");
  }

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Account", href: "/account" },
          { label: "Register" },
        ]}
      />
      <div className="banknote-section-bg min-h-[70vh] py-6 md:py-8">
        <SiteContainer>
          <h1 className="account-page-title">Create an Account</h1>
          <Suspense fallback={<div className="text-white/70 text-sm">Loading registration form...</div>}>
            <RegisterForm />
          </Suspense>
        </SiteContainer>
      </div>
    </>
  );
}
