import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import {
  getProductById,
  getProductBySlug,
  getProducts,
  getRelatedProducts,
} from "@/lib/products";
import { formatPrice } from "@/lib/format";
import { getSubcategories } from "@/lib/categories";
import {
  getOriginalPrice,
  getProductCondition,
  getProductImages,
  getProductRating,
  getProductYear,
  RARITIES,
} from "@/lib/product-meta";
import Breadcrumb from "@/components/Breadcrumb";
import ProductGrid from "@/components/ProductGrid";
import ProductImageGallery from "@/components/products/ProductImageGallery";
import ProductPurchasePanel, {
  CATEGORY_LABELS,
} from "@/components/products/ProductPurchasePanel";
import SiteContainer from "@/components/SiteContainer";

const CONDITION_LABELS: Record<string, string> = {
  excellent: "Excellent",
  "very-good": "Very Good",
  good: "Good",
  fair: "Fair",
};

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let product = await getProductBySlug(slug);

  if (!product && UUID_RE.test(slug)) {
    const byId = await getProductById(slug);
    if (byId?.slug) {
      redirect(`/products/${byId.slug}`);
    }
  }

  if (!product) notFound();

  const allProducts = await getProducts();

  const subcategories = getSubcategories(product.category);
  const subLabel = subcategories.find((s) => s.slug === product.subcategory)?.label;
  const images = getProductImages(product);
  const rating = getProductRating(product);
  const condition = getProductCondition(product);
  const year = getProductYear(product);
  const originalPrice = getOriginalPrice(product);
  const savePercent =
    originalPrice && originalPrice > product.price
      ? Math.round(((originalPrice - product.price) / originalPrice) * 100)
      : null;
  const rarityLabel = RARITIES.find((r) => r.value === product.rarity)?.label;
  const related = getRelatedProducts(allProducts, product.id, 6);
  const categoryLabel =
    subLabel?.toUpperCase() ?? CATEGORY_LABELS[product.category] ?? product.category.toUpperCase();
  const shareUrl = `https://jbantique.com/products/${product.slug}`;

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: product.category, href: `/${product.category}` },
          { label: product.name },
        ]}
      />

      <div className="banknote-section-bg min-h-[60vh]">
        <SiteContainer className="py-4 sm:py-6">
          <div className="grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-6 lg:gap-8">
            <ProductImageGallery
              images={images}
              alt={product.name}
              badge={
                product.isNewArrival ? (
                  <span className="absolute top-4 left-4 bg-[#03a9f5] text-white text-sm font-bold px-3 py-1 rounded-md z-10">
                    New
                  </span>
                ) : undefined
              }
            />

            <div className="flex flex-col">
              <p className="text-sm text-[#ffe000] font-medium uppercase tracking-wide mb-2">
                {product.country}
                {subLabel && <span className="text-white/50"> · {subLabel}</span>}
              </p>

              <h1 className="text-2xl md:text-3xl font-bold text-white mb-3 leading-tight">
                {product.name}
              </h1>

              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-1">
                  <svg className="w-5 h-5 text-[#FFD700]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-white font-medium">{rating.score}</span>
                </div>
                <span className="text-white/50 text-sm">({rating.reviews} reviews)</span>
              </div>

              <div className="mb-6">
                <p className="text-3xl font-bold text-white">{formatPrice(product.price)}</p>
                {originalPrice && savePercent && (
                  <p className="text-emerald-400 text-sm mt-1">
                    <span className="line-through text-white/40 mr-2">{formatPrice(originalPrice)}</span>
                    Save {savePercent}%
                  </p>
                )}
              </div>

              <div className="mb-6 grid grid-cols-3 gap-2 text-sm sm:gap-3">
                <div className="rounded-lg bg-white/10 p-2.5 sm:p-3">
                  <p className="text-[10px] uppercase tracking-wide text-white/50 sm:text-xs">Condition</p>
                  <p className="mt-1 text-xs font-medium text-white sm:text-sm">{CONDITION_LABELS[condition]}</p>
                </div>
                <div className="rounded-lg bg-white/10 p-2.5 sm:p-3">
                  <p className="text-[10px] uppercase tracking-wide text-white/50 sm:text-xs">Year</p>
                  <p className="mt-1 text-xs font-medium text-white sm:text-sm">{year || "—"}</p>
                </div>
                <div className="rounded-lg bg-white/10 p-2.5 sm:p-3">
                  <p className="text-[10px] uppercase tracking-wide text-white/50 sm:text-xs">Rarity</p>
                  <p className="mt-1 text-xs font-medium text-white sm:text-sm">{rarityLabel ?? "—"}</p>
                </div>
              </div>

              <ProductPurchasePanel
                product={product}
                categoryLabel={categoryLabel}
                shareUrl={shareUrl}
              />

              <div className="mt-6 flex flex-wrap gap-4 text-sm">
                <Link
                  href={`/${product.category}`}
                  className="text-[#FFD700] hover:underline"
                >
                  Browse more {product.category}
                </Link>
                {subLabel && (
                  <Link
                    href={`/${product.subcategory}`}
                    className="text-[#FFD700] hover:underline"
                  >
                    View {subLabel}
                  </Link>
                )}
              </div>
            </div>
          </div>

          {related.length > 0 && (
            <section className="mt-8 sm:mt-10 border-t border-white/10 pt-6">
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">
                Related Items
              </h2>
              <ProductGrid products={related} variant="listing" />
            </section>
          )}
        </SiteContainer>
      </div>
    </>
  );
}
