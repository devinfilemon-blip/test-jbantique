"use client";

import {
  CONDITIONS,
  RARITIES,
  type Condition,
  type Rarity,
} from "@/lib/product-meta";
import type { ProductCategory } from "@/lib/types";

export interface FilterState {
  search: string;
  category: ProductCategory | "all";
  minPrice: number;
  maxPrice: number;
  rarity: Rarity | "all";
  condition: Condition | "all";
  country: string;
  subcategory: string;
}

interface Subcategory {
  slug: string;
  label: string;
}

export default function ProductFilterSidebar({
  filters,
  onChange,
  countries,
  subcategories,
  priceCeiling,
  showCategoryFilter = true,
  mobileOpen,
  onClose,
}: {
  filters: FilterState;
  onChange: (patch: Partial<FilterState>) => void;
  countries: string[];
  subcategories: Subcategory[];
  priceCeiling: number;
  showCategoryFilter?: boolean;
  mobileOpen?: boolean;
  onClose?: () => void;
}) {
  const panel = (
    <div className="product-filter-panel rounded-2xl border border-white/10 bg-black/60 backdrop-blur-md p-5 md:p-6">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-white font-bold text-lg">Filters</h3>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="lg:hidden flex min-h-11 min-w-11 items-center justify-center text-white/60 hover:text-white"
            aria-label="Close filters"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {showCategoryFilter && (
        <FilterGroup title="Category">
          {(
            [
              { value: "all", label: "All Categories" },
              { value: "coins", label: "Coins" },
              { value: "banknotes", label: "Banknotes" },
              { value: "accessories", label: "Accessories" },
            ] as const
          ).map((opt) => (
            <FilterRadio
              key={opt.value}
              name="category"
              label={opt.label}
              checked={filters.category === opt.value}
              onChange={() => onChange({ category: opt.value })}
            />
          ))}
        </FilterGroup>
      )}

      {subcategories.length > 0 && (
        <FilterGroup title="Type">
          <FilterRadio
            name="subcategory"
            label="All Types"
            checked={!filters.subcategory}
            onChange={() => onChange({ subcategory: "" })}
          />
          {subcategories.map((sub) => (
            <FilterRadio
              key={sub.slug}
              name="subcategory"
              label={sub.label}
              checked={filters.subcategory === sub.slug}
              onChange={() => onChange({ subcategory: sub.slug })}
            />
          ))}
        </FilterGroup>
      )}

      <FilterGroup title="Price Range">
        <input
          type="range"
          min={0}
          max={priceCeiling}
          step={100}
          value={filters.maxPrice}
          onChange={(e) => onChange({ maxPrice: Number(e.target.value) })}
          className="product-range w-full"
        />
        <div className="flex justify-between text-sm mt-2">
          <span className="text-[#FFD700] font-medium">Rs. 0</span>
          <span className="text-[#FFD700] font-medium">Rs. {filters.maxPrice.toLocaleString()}</span>
        </div>
      </FilterGroup>

      <FilterGroup title="Rarity">
        {RARITIES.map((r) => (
          <FilterRadio
            key={r.value}
            name="rarity"
            label={r.label}
            checked={filters.rarity === r.value}
            onChange={() => onChange({ rarity: r.value })}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Condition">
        {CONDITIONS.map((c) => (
          <FilterRadio
            key={c.value}
            name="condition"
            label={c.label}
            checked={filters.condition === c.value}
            onChange={() => onChange({ condition: c.value })}
          />
        ))}
      </FilterGroup>

      {countries.length > 0 && (
        <FilterGroup title="Country">
          <FilterRadio
            name="country"
            label="All Countries"
            checked={!filters.country}
            onChange={() => onChange({ country: "" })}
          />
          {countries.map((country) => (
            <FilterRadio
              key={country}
              name="country"
              label={country}
              checked={filters.country === country}
              onChange={() => onChange({ country })}
            />
          ))}
        </FilterGroup>
      )}

      <button
        type="button"
        onClick={() =>
          onChange({
            search: "",
            category: "all",
            minPrice: 0,
            maxPrice: priceCeiling,
            rarity: "all",
            condition: "all",
            country: "",
            subcategory: "",
          })
        }
        className="w-full mt-2 py-2.5 rounded-lg border border-white/20 text-white/80 text-sm font-medium hover:border-[#FFD700] hover:text-[#FFD700] transition-colors"
      >
        Clear All Filters
      </button>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-[260px] shrink-0">{panel}</aside>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/70" onClick={onClose} />
          <div className="absolute left-0 top-0 bottom-0 w-[min(320px,90vw)] overflow-y-auto p-4">
            {panel}
          </div>
        </div>
      )}
    </>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-6 pb-6 border-b border-white/10 last:border-0 last:pb-0 last:mb-0">
      <h4 className="text-white font-semibold text-sm mb-3">{title}</h4>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function FilterRadio({
  name,
  label,
  checked,
  onChange,
}: {
  name: string;
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex items-center gap-2.5 cursor-pointer group py-1.5 min-h-10">
      <input
        type="radio"
        name={name}
        checked={checked}
        onChange={onChange}
        className="product-radio"
      />
      <span
        className={`text-sm transition-colors ${
          checked ? "text-[#FFD700] font-medium" : "text-white/70 group-hover:text-white"
        }`}
      >
        {label}
      </span>
    </label>
  );
}
