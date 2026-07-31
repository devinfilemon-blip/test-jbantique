import { filterProducts, getProducts, getTrendingProducts } from "@/lib/products";
import { getReviews } from "@/lib/reviews";
import HomeHero from "@/components/home/HomeHero";
import HomeCategories from "@/components/home/HomeCategories";
import HomeQuickLinks from "@/components/home/HomeQuickLinks";
import HomeFeatures from "@/components/home/HomeFeatures";
import HomeReviews from "@/components/home/HomeReviews";
import ProductSection from "@/components/ProductSection";

export default async function HomePage() {
  try {
    const products = await getProducts();
    const reviews = await getReviews();
    // Compact grid is 6 columns on large screens → 12 items = 2 rows
    const newArrivals = filterProducts(products, { isNewArrival: true }).slice(0, 12);
    const trending = getTrendingProducts(products).slice(0, 12);
    const featured = filterProducts(products, { featured: true }).slice(0, 12);

    return (
      <div className="bg-black relative">
        <HomeHero />
        <HomeCategories />
        <HomeQuickLinks />

        {newArrivals.length > 0 && (
          <ProductSection
            title="New Arrivals"
            subtitle="World Banknotes, Coins Newly Listed Everyday!"
            products={newArrivals}
            showAllLink="/new-arrivals"
            showAllLabel="More Items"
          />
        )}

        {trending.length > 0 && (
          <ProductSection
            title="Trending Items"
            subtitle="Most popular picks among collectors right now"
            products={trending}
            showAllLink="/new-arrivals"
            showAllLabel="More Items"
          />
        )}

        {featured.length > 0 && (
          <ProductSection
            title="Featured Collectibles"
            subtitle="Hand-picked rare and premium items"
            products={featured}
            showAllLink="/new-arrivals"
            showAllLabel="More Items"
          />
        )}

        <HomeFeatures />
        <HomeReviews reviews={reviews} />
      </div>
    );
  } catch {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="text-center text-white max-w-md">
          <h1 className="text-2xl font-semibold mb-3">Store temporarily unavailable</h1>
          <p className="text-white/70 text-sm">
            Database engine issue on the server. In Hostinger, restart the Node.js app. Also make
            sure the product <code className="text-white/90">slug</code> column exists (run{" "}
            <code className="text-white/90">prisma/add-product-slug.sql</code> in phpMyAdmin).
          </p>
        </div>
      </div>
    );
  }
}
