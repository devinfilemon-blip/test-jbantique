"use client";

import { useEffect, useState } from "react";
import type { Product } from "@/lib/types";
import AddToCartButton from "@/components/AddToCartButton";
import WishlistButton from "@/components/WishlistButton";

const CATEGORY_LABELS: Record<string, string> = {
  banknotes: "NOTES",
  coins: "COINS",
  accessories: "ACCESSORIES",
};

function PaymentLogos() {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 sm:gap-x-4" aria-label="Accepted payment methods">
      <img
        src="/payments/apple-pay.svg"
        alt="Apple Pay"
        className="h-5 w-auto brightness-0 invert opacity-90 sm:h-6"
        width={80}
        height={32}
      />
      <img
        src="/payments/google-pay.svg"
        alt="Google Pay"
        className="h-5 w-auto brightness-0 invert opacity-90 sm:h-6"
        width={72}
        height={28}
      />
      <img
        src="/payments/klarna.svg"
        alt="Klarna"
        className="h-5 w-auto brightness-0 invert opacity-90 sm:h-6"
        width={90}
        height={32}
      />
      <span className="inline-flex items-center" title="Mastercard" aria-label="Mastercard">
        <span className="h-5 w-5 rounded-full bg-[#eb001b] sm:h-6 sm:w-6" aria-hidden />
        <span className="-ml-2.5 h-5 w-5 rounded-full bg-[#f79e1b] sm:-ml-3 sm:h-6 sm:w-6" aria-hidden />
      </span>
      <span className="text-sm font-bold italic tracking-wide text-white/90 sm:text-base" title="Visa">
        VISA
      </span>
    </div>
  );
}

function TrustBadges() {
  const items = [
    {
      label: "Fast & Secure Shipping",
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      label: "Flexible Exchange",
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182" />
        </svg>
      ),
    },
    {
      label: "Transparent Policy",
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-3 divide-x divide-white/10 border-y border-white/10 py-4">
      {items.map((item) => (
        <div key={item.label} className="flex flex-col items-center gap-2 px-2 text-center">
          <span className="text-[#FFD700]/90">{item.icon}</span>
          <span className="text-[11px] leading-snug text-white/70 sm:text-xs">{item.label}</span>
        </div>
      ))}
    </div>
  );
}

function ShareButtons({ url, title }: { url: string; title: string }) {
  const [shareUrl, setShareUrl] = useState(url);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setShareUrl(`${window.location.origin}${window.location.pathname}`);
    }
  }, []);

  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(title);

  const links = [
    {
      label: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      icon: (
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      ),
    },
    {
      label: "X",
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
      icon: (
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      ),
    },
    {
      label: "Pinterest",
      href: `https://pinterest.com/pin/create/button/?url=${encodedUrl}&description=${encodedTitle}`,
      icon: (
        <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
      ),
    },
    {
      label: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      icon: (
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 114.127 0 2.063 2.063 0 01-2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      ),
    },
    {
      label: "Telegram",
      href: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`,
      icon: (
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
      ),
    },
  ];

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm font-semibold text-white">Share:</span>
      <div className="flex items-center gap-2.5">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Share on ${link.label}`}
            className="text-white/60 transition-colors hover:text-[#FFD700]"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              {link.icon}
            </svg>
          </a>
        ))}
      </div>
    </div>
  );
}

export default function ProductPurchasePanel({
  product,
  categoryLabel,
  shareUrl,
}: {
  product: Product;
  categoryLabel: string;
  shareUrl: string;
}) {
  const maxStock = Math.max(product.stock ?? 99, 1);
  const [quantity, setQuantity] = useState(1);
  const outOfStock = Boolean(product.soldOut) || (product.stock ?? 1) <= 0;

  const decrease = () => setQuantity((q) => Math.max(1, q - 1));
  const increase = () => setQuantity((q) => Math.min(maxStock, q + 1));

  return (
    <div className="rounded-xl border border-white/10 bg-black/50 p-4 text-white shadow-sm backdrop-blur-sm sm:p-5">
      <p className="mb-5 text-sm leading-relaxed text-white/75">{product.description}</p>

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-stretch">
        <div className="flex shrink-0 items-stretch overflow-hidden rounded-md border border-white/20 bg-black/40">
          <button
            type="button"
            onClick={decrease}
            disabled={quantity <= 1 || outOfStock}
            aria-label="Decrease quantity"
            className="flex min-h-11 min-w-11 items-center justify-center px-3 text-lg text-white/80 transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
          >
            −
          </button>
          <span className="flex min-w-12 items-center justify-center border-x border-white/20 px-3 text-sm font-medium text-white">
            {quantity}
          </span>
          <button
            type="button"
            onClick={increase}
            disabled={quantity >= maxStock || outOfStock}
            aria-label="Increase quantity"
            className="flex min-h-11 min-w-11 items-center justify-center px-3 text-lg text-white/80 transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
          >
            +
          </button>
        </div>

        <AddToCartButton
          product={product}
          quantity={quantity}
          disabled={outOfStock}
          redirectToCart
          className="min-h-11 flex-1 px-6 text-sm font-semibold uppercase tracking-wide"
        />
      </div>

      <div className="mb-5">
        <PaymentLogos />
      </div>

      <TrustBadges />

      <div className="mt-4 mb-5">
        <WishlistButton productId={product.id} variant="dark" showLabel />
      </div>

      <div className="space-y-3 border-t border-white/10 pt-4">
        <p className="text-sm text-white/80">
          <span className="font-semibold text-white">Category:</span>{" "}
          <span className="font-semibold uppercase tracking-wide text-[#FFD700]">
            {categoryLabel}
          </span>
        </p>
        <ShareButtons url={shareUrl} title={product.name} />
      </div>
    </div>
  );
}

export { CATEGORY_LABELS };
