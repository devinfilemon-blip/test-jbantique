import { Suspense } from "react";
import Breadcrumb from "@/components/Breadcrumb";
import LoginForm from "@/components/account/LoginForm";
import SiteContainer from "@/components/SiteContainer";
import { redirect } from "next/navigation";
import { isCustomerAuthenticated } from "@/lib/customer-auth";

export default async function LoginPage() {
  if (await isCustomerAuthenticated()) {
    redirect("/account");
  }

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Account", href: "/account" },
          { label: "Login" },
        ]}
      />
      <div className="banknote-section-bg min-h-[70vh] py-6 md:py-8">
        <SiteContainer>
          <h1 className="account-page-title">Already Registered?</h1>
          <Suspense fallback={<div className="text-white/70 text-sm">Loading login form...</div>}>
            <LoginForm />
          </Suspense>
        </SiteContainer>
      </div>
    </>
  );
}
