"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { calculateOrderTotal } from "@/lib/checkout";
import OrderSummary from "./OrderSummary";

const initialForm = {
  name: "",
  phone: "",
  address: "",
  state: "",
  city: "",
  postcode: "",
  landmark: "",
  notes: "",
};

export default function CheckoutForm() {
  const router = useRouter();
  const { items, totalPrice, clearCart } = useCart();
  const [form, setForm] = useState(initialForm);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { shipping, total } = calculateOrderTotal(totalPrice);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!termsAccepted) {
      setError("Please accept the terms and conditions to place your order.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items,
          subtotal: totalPrice,
          shipping,
          total,
          shippingAddress: form,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to place order");
        setLoading(false);
        return;
      }

      clearCart();
      router.push(`/checkout/payment?orderId=${data.id}`);
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  const update = (field: keyof typeof form, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="grid lg:grid-cols-5 gap-6 lg:gap-8">
      <div className="lg:col-span-3 space-y-8">
        {error && (
          <div className="bg-red-50 text-red-700 px-4 py-3 rounded-lg text-sm border border-red-200">
            {error}
          </div>
        )}

        <section className="checkout-form-section">
          <h2 className="checkout-section-title">Contact information</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="checkout-label">Name *</label>
              <input
                required
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                placeholder="Your full name"
                className="checkout-input"
              />
            </div>
            <div>
              <label className="checkout-label">Phone No *</label>
              <input
                required
                type="tel"
                value={form.phone}
                onChange={(e) => update("phone", e.target.value)}
                placeholder="10-digit mobile number"
                className="checkout-input"
              />
            </div>
          </div>
          <div className="mt-4">
            <label className="checkout-label">Address *</label>
            <input
              required
              value={form.address}
              onChange={(e) => update("address", e.target.value)}
              placeholder="House no., street, area"
              className="checkout-input"
            />
          </div>
          <div className="mt-4">
            <label className="checkout-label">State *</label>
            <input
              required
              value={form.state}
              onChange={(e) => update("state", e.target.value)}
              placeholder="State"
              className="checkout-input"
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="checkout-label">City *</label>
              <input
                required
                value={form.city}
                onChange={(e) => update("city", e.target.value)}
                placeholder="City"
                className="checkout-input"
              />
            </div>
            <div>
              <label className="checkout-label">Postcode *</label>
              <input
                required
                value={form.postcode}
                onChange={(e) => update("postcode", e.target.value)}
                placeholder="PIN code"
                className="checkout-input"
              />
            </div>
          </div>
          <div className="mt-4">
            <label className="checkout-label">Landmark *</label>
            <input
              required
              value={form.landmark}
              onChange={(e) => update("landmark", e.target.value)}
              placeholder="Nearby landmark for easy delivery"
              className="checkout-input"
            />
          </div>
        </section>

        <section className="checkout-form-section">
          <h2 className="checkout-section-title">Order Notes (Optional)</h2>
          <textarea
            rows={4}
            value={form.notes}
            onChange={(e) => update("notes", e.target.value)}
            placeholder="Notes about your order, e.g. special notes for delivery."
            className="checkout-input resize-none"
          />
        </section>
      </div>

      <div className="lg:col-span-2">
        <div className="lg:sticky lg:top-24">
          <OrderSummary
            items={items}
            subtotal={totalPrice}
            shipping={shipping}
            total={total}
            showTerms
            termsAccepted={termsAccepted}
            onTermsChange={setTermsAccepted}
            action={
              <button
                type="submit"
                disabled={loading}
                className="checkout-btn-primary w-full"
              >
                {loading ? "Placing Order..." : "Place Order"}
              </button>
            }
          />
          <p className="text-xs text-gray-500 leading-relaxed mt-4">
            Your personal data will be used to process your order, support your experience
            throughout this website, and for other purposes described in our{" "}
            <a href="/about/privacy" className="underline hover:no-underline">
              privacy policy
            </a>
            .
          </p>
        </div>
      </div>
    </form>
  );
}
