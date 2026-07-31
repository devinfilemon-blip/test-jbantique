"use client";

import { useWishlist } from "@/context/WishlistContext";

export default function WishlistButton({
  productId,
  className = "",
  size = "md",
  variant = "dark",
  showLabel = false,
}: {
  productId: string;
  className?: string;
  size?: "sm" | "md";
  variant?: "dark" | "light";
  showLabel?: boolean;
}) {
  const { isWishlisted, toggleWishlist, loading } = useWishlist();
  const saved = isWishlisted(productId);

  const buttonSize =
    size === "sm"
      ? "h-8 w-8"
      : "h-10 w-10";

  const iconSize = size === "sm" ? "w-4 h-4" : "w-5 h-5";

  const toneClass = showLabel
    ? variant === "light"
      ? saved
        ? "text-red-500"
        : "text-black hover:text-red-500"
      : saved
        ? "text-red-400"
        : "text-white/85 hover:text-[#FFD700]"
    : variant === "light"
      ? saved
        ? "text-red-500"
        : "text-black hover:text-red-500"
      : saved
        ? "border-red-400/60 bg-red-500/20 text-red-400"
        : "border-white/20 bg-black/50 text-white hover:border-[#FFD700]/60 hover:text-[#FFD700]";

  const heart = (
    <svg
      className={showLabel ? "h-5 w-5 shrink-0" : iconSize}
      viewBox="0 0 24 24"
      fill={saved ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={saved ? 0 : 1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );

  if (showLabel) {
    return (
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          void toggleWishlist(productId);
        }}
        disabled={loading}
        aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
        className={`inline-flex items-center gap-2 text-sm font-medium transition-colors disabled:opacity-60 ${toneClass} ${className}`}
      >
        {heart}
        <span>{saved ? "Saved to wishlist" : "Add to wishlist"}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        void toggleWishlist(productId);
      }}
      disabled={loading}
      aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
      className={`inline-flex items-center justify-center rounded-full border transition-all duration-200 disabled:opacity-60 ${buttonSize} ${
        variant === "dark" ? toneClass : `border-transparent bg-transparent ${toneClass}`
      } ${className}`}
    >
      {heart}
    </button>
  );
}
