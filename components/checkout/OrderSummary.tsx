import Image from "next/image";
import Link from "next/link";
import { COMPANY } from "@/lib/company";
import { formatPrice } from "@/lib/format";
import type { CartItem } from "@/lib/types";

export default function OrderSummary({
  items,
  subtotal,
  shipping,
  total,
  showDisclaimer = false,
  showTerms = false,
  termsAccepted,
  onTermsChange,
  action,
}: {
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  showDisclaimer?: boolean;
  showTerms?: boolean;
  termsAccepted?: boolean;
  onTermsChange?: (v: boolean) => void;
  action?: React.ReactNode;
}) {
  return (
    <div className="checkout-summary-card">
      <h2 className="checkout-summary-title">Your Order Summary</h2>

      <div className="space-y-4">
        {items.map((item) => {
          const qty = Math.max(1, item.quantity);
          return (
            <div key={item.productId} className="flex gap-3">
              <div className="relative w-16 h-16 shrink-0 rounded-lg overflow-hidden border border-gray-200 bg-white">
                {item.image && (
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-contain p-1"
                    sizes="64px"
                  />
                )}
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-gray-700 text-white text-[10px] font-bold flex items-center justify-center">
                  {qty}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 line-clamp-2 leading-snug">
                  {item.name}
                </p>
                <p className="text-sm font-semibold text-gray-900 mt-1">
                  {formatPrice(item.price * qty)}
                </p>
                <p className="text-xs text-emerald-600 mt-0.5">{formatPrice(item.price)}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="checkout-summary-divider" />

      <div className="space-y-2 text-sm">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between text-gray-600">
          <span>{COMPANY.shipping.label}</span>
          <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
        </div>
      </div>

      <div className="checkout-summary-divider" />

      <div className="flex justify-between items-center">
        <span className="text-lg font-bold text-gray-900">Total</span>
        <span className="text-xl font-bold text-gray-900">{formatPrice(total)}</span>
      </div>

      {subtotal < COMPANY.shipping.freeAbove && (
        <p className="text-xs text-gray-500 mt-3">
          Free shipping on orders above {formatPrice(COMPANY.shipping.freeAbove)}
        </p>
      )}

      {showDisclaimer && (
        <p className="text-xs text-gray-500 leading-relaxed mt-4">
          Kindly ensure the quantity and price are correct before proceeding with your order.
        </p>
      )}

      {showTerms && (
        <label className="flex items-start gap-2.5 mt-4 cursor-pointer">
          <input
            type="checkbox"
            checked={termsAccepted}
            onChange={(e) => onTermsChange?.(e.target.checked)}
            className="checkout-checkbox mt-0.5"
          />
          <span className="text-xs text-gray-600 leading-relaxed">
            I have read and agree to the website{" "}
            <Link href="/about/terms" className="text-[#1a2744] underline hover:no-underline" target="_blank">
              terms and conditions
            </Link>{" "}
            <span className="text-red-500">*</span>
          </span>
        </label>
      )}

      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
