"use client";

import { useEffect, useMemo, useState } from "react";
import type { Product, ProductCategory } from "@/lib/types";
import { productMatchesSubcategory } from "@/lib/categories";
import {
  getMaxPrice,
  getProductCondition,
  getProductRarity,
  sortProducts,
  type SortOption,
} from "@/lib/product-meta";
import ProductGrid from "../ProductGrid";
import ProductFilterSidebar, { type FilterState } from "./ProductFilterSidebar";

export default function ProductListing({
  products,
  title,
  description,
  defaultCategory = "all",
  subcategories = [],
  showCategoryFilter = true,
  initialSearch = "",
  initialSubcategory = "",
  initialCountry = "",
}: {
  products: Product[];
  title: string;
  description?: string;
  defaultCategory?: ProductCategory | "all";
  subcategories?: { slug: string; label: string }[];
  showCategoryFilter?: boolean;
  initialSearch?: string;
  initialSubcategory?: string;
  initialCountry?: string;
}) {
  const priceCeiling = useMemo(() => getMaxPrice(products), [products]);
  const countries = useMemo(
    () => [...new Set(products.map((p) => p.country))].sort(),
    [products]
  );

  const [mobileFilters, setMobileFilters] = useState(false);
  const [sort, setSort] = useState<SortOption>("price-asc");
  const [filters, setFilters] = useState<FilterState>({
    search: initialSearch,
    category: defaultCategory,
    minPrice: 0,
    maxPrice: priceCeiling,
    rarity: "all",
    condition: "all",
    country: initialCountry,
    subcategory: initialSubcategory,
  });

  useEffect(() => {
    if (!mobileFilters) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileFilters]);

  const updateFilters = (patch: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...patch }));
  };

  const filtered = useMemo(() => {
    let result = products.filter((p) => {
      if (filters.category !== "all" && p.category !== filters.category) return false;
      if (filters.subcategory && !productMatchesSubcategory(p, filters.subcategory)) return false;
      if (filters.country && p.country !== filters.country) return false;
      if (p.price > filters.maxPrice) return false;
      if (filters.rarity !== "all" && getProductRarity(p) !== filters.rarity) return false;
      if (filters.condition !== "all" && getProductCondition(p) !== filters.condition) return false;
      if (filters.search) {
        const q = filters.search.toLowerCase();
        const match =
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.country.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
    return sortProducts(result, sort);
  }, [products, filters, sort]);

  const activeFilterCount = [
    filters.search,
    filters.category !== defaultCategory && filters.category !== "all",
    filters.subcategory,
    filters.country,
    filters.rarity !== "all",
    filters.condition !== "all",
    filters.maxPrice < priceCeiling,
  ].filter(Boolean).length;

  return (
    <div>
      <div className="mb-4 md:mb-5">
        <h1 className="text-white text-2xl md:text-4xl font-bold tracking-tight">{title}</h1>
        {description && (
          <p className="text-white/70 text-sm md:text-base mt-2 max-w-2xl leading-relaxed">
            {description}
          </p>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <svg
            className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="search"
            placeholder="Search for coins, notes, and more..."
            value={filters.search}
            onChange={(e) => updateFilters({ search: e.target.value })}
            className="product-search-input w-full pl-12 pr-4 py-3 rounded-xl border border-white/15 bg-black/50 text-white placeholder:text-white/40 focus:outline-none focus:border-[#FFD700]/50 transition-colors"
          />
        </div>
        <button
          type="button"
          onClick={() => setMobileFilters(true)}
          className="lg:hidden inline-flex min-h-11 items-center justify-center gap-2 px-5 py-3 rounded-xl border border-white/15 bg-black/50 text-white text-sm font-medium hover:border-[#FFD700]/50 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
          </svg>
          Filters
          {activeFilterCount > 0 && (
            <span className="bg-[#FFD700] text-black text-xs font-bold px-1.5 py-0.5 rounded-full">
              {activeFilterCount}
            </span>
          )}
        </button>
      </div>

      <div className="flex gap-5 lg:gap-6">
        <ProductFilterSidebar
          filters={filters}
          onChange={updateFilters}
          countries={countries}
          subcategories={subcategories}
          priceCeiling={priceCeiling}
          showCategoryFilter={showCategoryFilter}
          mobileOpen={mobileFilters}
          onClose={() => setMobileFilters(false)}
        />

        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3 mb-5 pb-4 border-b border-white/15">
            <p className="text-white font-semibold text-sm">
              {filtered.length} product{filtered.length !== 1 ? "s" : ""} found
            </p>
            <div className="flex items-center gap-2 text-sm w-full sm:w-auto">
              <span className="text-white/60 shrink-0">Sort by:</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                className="product-sort-select flex-1 sm:flex-none rounded-lg border border-white/15 bg-black/50 text-white px-3 py-2 text-sm focus:outline-none focus:border-[#FFD700]/50 cursor-pointer"
              >
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A to Z</option>
                <option value="name-desc">Name: Z to A</option>
                <option value="date-desc">Newest First</option>
                <option value="date-asc">Oldest First</option>
              </select>
            </div>
          </div>

          <ProductGrid
            products={filtered}
            variant="listing"
            emptyMessage="No products match your filters. Try adjusting your search or filters."
          />
        </div>
      </div>
    </div>
  );
}
