"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { calculateOrderTotal } from "@/lib/checkout";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";
import OrderSummary from "@/components/checkout/OrderSummary";
import ProductGrid from "@/components/ProductGrid";
import SiteContainer from "@/components/SiteContainer";

export default function CartPageContent({
  relatedProducts,
  addedProductName,
}: {
  relatedProducts: Product[];
  addedProductName?: string;
}) {
  const searchParams = useSearchParams();
  const addedId = searchParams.get("added");
  const { items, removeItem, updateQuantity, totalPrice, clearCart } = useCart();
  const { shipping, total } = calculateOrderTotal(totalPrice);
  const showAddedBanner = Boolean(addedId && addedProductName);

  if (items.length === 0) {
    return (
      <div className="checkout-page-bg min-h-[60vh]">
        <SiteContainer className="py-10 text-center">
          <h1 className="checkout-page-title mb-4">Shopping Cart</h1>
          <p className="text-gray-500 mb-8">No products in the cart.</p>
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
        <h1 className="checkout-page-title mb-4">Shopping Cart</h1>

        {showAddedBanner && (
          <div className="mb-8 rounded-xl border border-green-200 bg-green-50 px-4 py-4 sm:px-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <div>
                <p className="font-semibold text-green-900">Added to cart</p>
                <p className="text-sm text-green-800 mt-0.5">{addedProductName}</p>
              </div>
            </div>
            <Link
              href="/"
              className="text-sm font-medium text-green-800 hover:text-green-950 underline underline-offset-2"
            >
              Continue shopping
            </Link>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="checkout-cart-table">
              <div className="checkout-cart-header hidden md:grid">
                <span>Product</span>
                <span className="text-center">Price</span>
                <span className="text-center">Quantity</span>
                <span className="text-right">Total</span>
              </div>

              {items.map((item) => {
                const qty = Math.max(1, Number(item.quantity) || 1);
                const lineTotal = item.price * qty;
                return (
                  <div key={item.productId} className="checkout-cart-row">
                    <div className="flex items-start gap-3 min-w-0">
                      <button
                        type="button"
                        onClick={() => removeItem(item.productId)}
                        className="checkout-remove-btn shrink-0"
                        aria-label={`Remove ${item.name}`}
                      >
                        ×
                      </button>
                      <div className="relative w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-lg overflow-hidden border border-gray-200 bg-white">
                        {item.image && (
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-contain p-1.5"
                            sizes="80px"
                          />
                        )}
                      </div>
                      <Link
                        href={`/products/${item.slug || item.productId}`}
                        className="text-sm sm:text-base font-medium text-gray-900 hover:text-[#2879fe] line-clamp-3 leading-snug"
                      >
                        {item.name}
                      </Link>
                    </div>

                    <p className="checkout-mobile-label md:hidden">Price</p>
                    <p className="text-sm font-medium text-gray-900 md:text-center">
                      {formatPrice(item.price)}
                    </p>

                    <div className="md:flex md:justify-center">
                      <p className="checkout-mobile-label md:hidden">Quantity</p>
                      <div className="checkout-qty-control">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, qty - 1)}
                          className="checkout-qty-btn"
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="checkout-qty-value">{qty}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, qty + 1)}
                          className="checkout-qty-btn"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="md:text-right">
                      <p className="checkout-mobile-label md:hidden">Total</p>
                      <p className="text-sm font-bold text-gray-900">{formatPrice(lineTotal)}</p>
                    </div>
                  </div>
                );
              })}

              <div className="checkout-cart-footer">
                <Link href="/" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                  Continue shopping
                </Link>
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-sm text-gray-600 hover:text-red-600 transition-colors"
                >
                  Clear Cart
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-24">
              <OrderSummary
                items={items}
                subtotal={totalPrice}
                shipping={shipping}
                total={total}
                showDisclaimer
                action={
                  <Link href="/checkout" className="checkout-btn-primary w-full block text-center">
                    Check Out
                  </Link>
                }
              />
            </div>
          </div>
        </div>
      </SiteContainer>

      {relatedProducts.length > 0 && (
        <section className="border-t border-gray-200 bg-white py-6 md:py-8">
          <SiteContainer>
            <div className="mb-8">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Related Items</h2>
              <p className="text-gray-500 mt-2 text-sm sm:text-base">
                You may also like these collectibles
              </p>
            </div>
            <ProductGrid products={relatedProducts} variant="listing" />
          </SiteContainer>
        </section>
      )}
    </div>
  );
}
