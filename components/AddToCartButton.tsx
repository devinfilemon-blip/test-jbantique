"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/lib/types";

export default function AddToCartButton({
  product,
  className = "",
  disabled = false,
  compact = false,
  quantity = 1,
  redirectToCart = true,
  variant = "default",
}: {
  product: Product;
  className?: string;
  disabled?: boolean;
  compact?: boolean;
  quantity?: number;
  redirectToCart?: boolean;
  variant?: "default" | "product";
}) {
  const router = useRouter();
  const { addItem } = useCart();
  const [adding, setAdding] = useState(false);

  const variantClass =
    variant === "product"
      ? "bg-black text-white hover:bg-gray-900 disabled:hover:bg-black"
      : "bg-[#ffe000] hover:bg-[#0046be] text-[#191919] hover:text-white disabled:hover:bg-[#ffe000] disabled:hover:text-[#191919]";

  return (
    <button
      type="button"
      disabled={disabled || adding}
      onClick={() => {
        if (disabled || adding) return;
        setAdding(true);
        addItem(
          {
            productId: product.id,
            slug: product.slug,
            name: product.name,
            price: product.price,
            image: product.image,
          },
          quantity
        );
        if (redirectToCart) {
          router.push(`/cart?added=${encodeURIComponent(product.id)}`);
          return;
        }
        window.setTimeout(() => setAdding(false), 600);
      }}
      aria-label="Add to Cart"
      className={`inline-flex items-center justify-center gap-1.5 font-normal tracking-wide rounded-md transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${variantClass} ${
        compact
          ? "min-h-10 w-full px-2 py-2 text-[11px] sm:min-h-11 sm:px-3 sm:text-xs"
          : "min-h-11 px-4 py-2.5 text-sm"
      } ${className}`}
    >
      {variant !== "product" && (
        <svg
          className={`${compact ? "w-4 h-4 sm:w-5 sm:h-5" : "w-5 h-5"} shrink-0`}
          fill="currentColor"
          viewBox="0 0 24 24"
          aria-hidden
        >
          <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1.003 1.003 0 0020 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
        </svg>
      )}
      {compact ? (
        <>
          <span className="uppercase font-semibold sm:hidden">Add</span>
          <span className="uppercase font-semibold hidden sm:inline">Add to Cart</span>
        </>
      ) : (
        <span className="uppercase font-semibold text-xs sm:text-sm">Add to Cart</span>
      )}
    </button>
  );
}
