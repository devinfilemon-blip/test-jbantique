"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import CheckoutForm from "@/components/checkout/CheckoutForm";
import SiteContainer from "@/components/SiteContainer";

export default function CheckoutPage() {
  const { items } = useCart();

  if (items.length === 0) {
    return (
      <div className="checkout-page-bg min-h-[60vh]">
        <SiteContainer className="py-10 text-center">
          <h1 className="checkout-page-title mb-4">Checkout</h1>
          <p className="text-gray-500 mb-8">Your cart is empty. Add items before checkout.</p>
          <Link href="/" className="checkout-btn-primary inline-block">
            Continue Shopping
          </Link>
        </SiteContainer>
      </div>
    );
  }

  return (
    <div className="checkout-page-bg min-h-[60vh]">
      <SiteContainer className="py-6 md:py-8">
        <h1 className="checkout-page-title mb-5">Checkout</h1>
        <CheckoutForm />
      </SiteContainer>
    </div>
  );
}
