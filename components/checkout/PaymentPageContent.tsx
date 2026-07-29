"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import PaymentDetails from "@/components/checkout/PaymentDetails";
import SiteContainer from "@/components/SiteContainer";
import type { Order } from "@/lib/types";

function PaymentSkeleton() {
  return (
    <div className="payment-page-wrap payment-skeleton">
      <div className="payment-success-header">
        <div className="payment-skeleton-circle" />
        <div className="flex-1 space-y-2">
          <div className="payment-skeleton-line w-48" />
          <div className="payment-skeleton-line w-64" />
        </div>
      </div>
      <div className="payment-order-grid">
        {[1, 2, 3].map((i) => (
          <div key={i} className="payment-skeleton-card" />
        ))}
      </div>
      <div className="payment-skeleton-block" />
      <div className="payment-methods-grid">
        <div className="payment-skeleton-block" />
        <div className="payment-skeleton-block" />
      </div>
    </div>
  );
}

export default function PaymentPageContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!orderId) {
      setError("Order not found");
      setLoading(false);
      return;
    }

    fetch(`/api/orders/${orderId}`)
      .then(async (res) => {
        if (!res.ok) throw new Error("Order not found");
        return res.json() as Promise<Order>;
      })
      .then(setOrder)
      .catch(() => setError("Order not found"))
      .finally(() => setLoading(false));
  }, [orderId]);

  return (
    <div className="payment-page-bg min-h-[60vh]">
      <div className="payment-hero-banner">
        <SiteContainer>
          <p className="payment-hero-eyebrow">Secure Checkout</p>
          <h1 className="payment-hero-title">Payment Details</h1>
          <p className="payment-hero-desc">
            Transfer the amount and confirm your order via WhatsApp
          </p>
        </SiteContainer>
      </div>

      <SiteContainer className="py-6 md:py-8">
        {loading && <PaymentSkeleton />}

        {error && !loading && (
          <div className="payment-error-card">
            <div className="payment-error-icon" aria-hidden>
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            </div>
            <h2 className="payment-error-title">Order Not Found</h2>
            <p className="payment-error-text">{error}</p>
            <Link href="/" className="checkout-btn-primary inline-block mt-6">
              Back to Home
            </Link>
          </div>
        )}

        {order && !loading && <PaymentDetails order={order} />}
      </SiteContainer>
    </div>
  );
}
