import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import {
  getOriginalPrice,
  getProductCondition,
  getProductRating,
  getProductYear,
  isRareProduct,
} from "@/lib/product-meta";
import type { Product } from "@/lib/types";
import AddToCartButton from "./AddToCartButton";
import WishlistButton from "./WishlistButton";

const CONDITION_LABELS: Record<string, string> = {
  excellent: "Excellent",
  "very-good": "Very Good",
  good: "Good",
  fair: "Fair",
};

export default function ProductCard({
  product,
  variant = "compact",
}: {
  product: Product;
  variant?: "compact" | "listing";
}) {
  const isSoldOut = product.soldOut === true;

  if (variant === "listing") {
    const rating = getProductRating(product);
    const condition = getProductCondition(product);
    const year = getProductYear(product);
    const originalPrice = getOriginalPrice(product);
    const savePercent =
      originalPrice && originalPrice > product.price
        ? Math.round(((originalPrice - product.price) / originalPrice) * 100)
        : null;

    return (
      <div className="product-listing-card group flex flex-col h-full rounded-2xl border border-white/10 bg-black/50 overflow-hidden transition-all duration-300 hover:border-[#FFD700]/40 hover:shadow-lg hover:shadow-[#FFD700]/5 hover:-translate-y-1">
        <Link href={`/products/${product.slug}`} className="block shrink-0">
          <div className="relative aspect-square bg-white/5 p-4 overflow-hidden">
            <div className="relative w-full h-full bg-white rounded-lg overflow-hidden">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 50vw, 25vw"
              />
            </div>
            <div className="absolute top-3 left-3 flex flex-col gap-1.5">
              {isRareProduct(product) && (
                <span className="bg-red-600 text-white text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded-md">
                  Rare
                </span>
              )}
              {product.isNewArrival && (
                <span className="bg-[#03a9f5] text-white text-[10px] font-bold uppercase px-2 py-1 rounded-md">
                  New
                </span>
              )}
              {isSoldOut && (
                <span className="bg-[#191919] text-white text-[10px] font-bold uppercase px-2 py-1 rounded-md">
                  Sold Out
                </span>
              )}
            </div>
            <div className="absolute top-3 right-3 z-10">
              <WishlistButton productId={product.id} size="sm" />
            </div>
          </div>
        </Link>

        <div className="flex flex-col flex-1 p-4">
          <Link href={`/products/${product.slug}`} className="block flex-1">
            <div className="flex items-center gap-1.5 mb-2 h-5 shrink-0">
              <svg className="w-4 h-4 text-[#FFD700] shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-white text-sm font-medium">{rating.score}</span>
              <span className="text-white/50 text-xs">({rating.reviews} reviews)</span>
            </div>

            <h3 className="text-white font-semibold text-sm leading-snug line-clamp-2 group-hover:text-[#FFD700] transition-colors mb-2 min-h-[2.75rem]">
              {product.name}
            </h3>

            <p className="text-white text-lg font-bold h-7 shrink-0">{formatPrice(product.price)}</p>

            <p className="text-emerald-400 text-xs mt-1 min-h-[2rem] line-clamp-2 shrink-0">
              {originalPrice && savePercent && (
                <>
                  <span className="line-through text-white/40 mr-1">{formatPrice(originalPrice)}</span>
                  Was {formatPrice(originalPrice)} · Save {savePercent}%
                </>
              )}
            </p>

            <p className="text-white/50 text-xs mt-1 h-4 shrink-0 capitalize">
              {CONDITION_LABELS[condition]} · {year}
            </p>
          </Link>

          <div className="mt-auto pt-3">
            <AddToCartButton
              product={product}
              disabled={isSoldOut}
              className="w-full justify-center"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="product-card-compact group flex flex-col h-full w-full min-w-0 bg-black">
      <Link href={`/products/${product.slug}`} className="block shrink-0">
        <div className="relative aspect-square bg-black overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-contain p-1"
            sizes="(max-width: 640px) 50vw, 16vw"
          />
          <div className="absolute top-2 left-2 flex gap-1">
            {product.isNewArrival && (
              <span className="bg-[#03a9f5] text-white text-xs font-medium px-2 py-0.5">
                New
              </span>
            )}
            {isSoldOut && (
              <span className="bg-[#191919] text-white text-xs font-medium px-2 py-0.5">
                Sold Out
              </span>
            )}
          </div>
          <div className="absolute top-2 right-2 z-10">
            <WishlistButton productId={product.id} size="sm" />
          </div>
        </div>
      </Link>

      <div className="flex flex-col flex-1 pt-2.5 sm:pt-3 pb-3 sm:pb-4 px-0.5 sm:px-1 min-h-0">
        <Link href={`/products/${product.slug}`} className="block">
          <h3 className="text-white text-xs sm:text-sm font-normal leading-snug sm:leading-[22px] line-clamp-2 sm:line-clamp-3 min-h-[2.5rem] sm:min-h-[4.125rem] hover:text-[#2879fe] transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-white font-medium text-sm mt-1 h-5 shrink-0">{formatPrice(product.price)}</p>
        <div className="mt-auto pt-2">
          <AddToCartButton
            product={product}
            disabled={isSoldOut}
            compact
            className="w-full justify-center"
          />
        </div>
      </div>
    </div>
  );
}
