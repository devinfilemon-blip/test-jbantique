"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { COMMON_COUNTRIES } from "@/lib/countries";
import { SHOP_CATEGORIES, getProductSubcategorySlugs, resolvePrimaryShopCategory } from "@/lib/categories";
import {
  deriveRarityFromPrice,
  getProductCondition,
  getProductImages,
  getProductRarity,
  getProductYear,
  RARITIES,
  CONDITIONS,
} from "@/lib/product-meta";
import type { Product, ProductCategory, ProductCondition, ProductRarity } from "@/lib/types";

function getInitialShopCategories(product?: Product): string[] {
  if (!product) return ["world-banknotes"];
  return getProductSubcategorySlugs(product);
}

export default function ProductForm({ product }: { product?: Product }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [imageSource, setImageSource] = useState<"url" | "upload">(() => {
    if (!product) return "upload";
    const imgs = getProductImages(product);
    return imgs.some((img) => img.startsWith("/uploads/")) ? "upload" : "url";
  });
  const [urlInput, setUrlInput] = useState("");

  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    getInitialShopCategories(product)
  );
  const [form, setForm] = useState({
    name: product?.name ?? "",
    price: product?.price?.toString() ?? "",
    compareAtPrice: product?.compareAtPrice?.toString() ?? "",
    description: product?.description ?? "",
    images: product ? getProductImages(product) : [] as string[],
    country: product?.country ?? "India",
    category: (product?.category ?? "banknotes") as ProductCategory,
    subcategory: product?.subcategory ?? "world-banknotes",
    year: product ? getProductYear(product) : "",
    rarity: (product ? getProductRarity(product) : "common") as ProductRarity,
    condition: (product ? getProductCondition(product) : "excellent") as ProductCondition,
    featured: product?.featured ?? false,
    isNewArrival: product?.isNewArrival ?? true,
    isTrending: product?.isTrending ?? false,
    stock: product?.stock?.toString() ?? (product?.soldOut ? "0" : "1"),
  });

  const toggleShopCategory = (slug: string) => {
    setSelectedCategories((current) => {
      const next = current.includes(slug)
        ? current.filter((item) => item !== slug)
        : [...current, slug];

      const primary = resolvePrimaryShopCategory(next);
      if (primary) {
        setForm((f) => ({
          ...f,
          category: primary.category,
          subcategory: primary.subcategory,
        }));
      }

      return next;
    });
  };

  const previewRarity = useMemo(() => {
    const price = parseFloat(form.price);
    if (Number.isNaN(price)) return form.rarity;
    return deriveRarityFromPrice(price, form.featured);
  }, [form.price, form.featured, form.rarity]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files?.length) return;

    setUploading(true);
    setError("");

    try {
      const uploaded: string[] = [];
      for (const file of Array.from(files)) {
        const body = new FormData();
        body.append("file", file);
        const res = await fetch("/api/upload", { method: "POST", body });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || "Failed to upload image");
          return;
        }
        uploaded.push(data.url);
      }
      setForm((f) => ({ ...f, images: [...f.images, ...uploaded] }));
      setImageSource("upload");
    } catch {
      setError("Failed to upload image");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleAddImageUrl = () => {
    const url = urlInput.trim();
    if (!url) return;
    setForm((f) => ({ ...f, images: [...f.images, url] }));
    setUrlInput("");
  };

  const handleRemoveImage = (index: number) => {
    setForm((f) => ({ ...f, images: f.images.filter((_, i) => i !== index) }));
  };

  const handleMoveImage = (index: number, direction: -1 | 1) => {
    setForm((f) => {
      const next = [...f.images];
      const target = index + direction;
      if (target < 0 || target >= next.length) return f;
      [next[index], next[target]] = [next[target], next[index]];
      return { ...f, images: next };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (form.images.length === 0) {
      setError("Please provide at least one image URL or upload image files");
      setLoading(false);
      return;
    }

    if (selectedCategories.length === 0) {
      setError("Select at least one shop category");
      setLoading(false);
      return;
    }

    const primary = resolvePrimaryShopCategory(selectedCategories);
    const price = parseFloat(form.price);
    const compareAtPrice = form.compareAtPrice
      ? parseFloat(form.compareAtPrice)
      : undefined;
    const stock = Math.max(0, Math.floor(parseInt(form.stock, 10) || 0));

    const payload = {
      name: form.name.trim(),
      price,
      compareAtPrice,
      description: form.description.trim(),
      image: form.images[0],
      images: form.images,
      country: form.country.trim(),
      category: primary?.category ?? form.category,
      subcategory: primary?.subcategory ?? form.subcategory,
      subcategories: selectedCategories,
      year: form.year.trim(),
      rarity: form.rarity,
      condition: form.condition,
      featured: form.featured,
      isNewArrival: form.isNewArrival,
      isTrending: form.isTrending,
      stock,
    };

    const url = product ? `/api/products/${product.id}` : "/api/products";
    const method = product ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const data = await res.json();
      setError(data.error || "Something went wrong");
      setLoading(false);
      return;
    }

    router.push("/admin/products");
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-3xl">
      {error && (
        <div className="bg-red-50 text-red-700 px-4 py-3 rounded-lg text-sm border border-red-200">
          {error}
        </div>
      )}

      <section className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
        <h2 className="text-lg font-bold text-[#1a2744]">Basic Information</h2>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Product Name *</label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            placeholder="e.g. India 100 Rupees Gandhi Polymer Banknote UNC"
            className="admin-input"
          />
          <p className="text-xs text-gray-500 mt-1">Include year in name if applicable — used for display &amp; filters</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Year</label>
            <input
              type="text"
              value={form.year}
              onChange={(e) => setForm((f) => ({ ...f, year: e.target.value }))}
              placeholder="e.g. 1935"
              className="admin-input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Country *</label>
            <input
              type="text"
              required
              list="country-options"
              value={form.country}
              onChange={(e) => setForm((f) => ({ ...f, country: e.target.value }))}
              placeholder="e.g. India"
              className="admin-input"
            />
            <datalist id="country-options">
              {COMMON_COUNTRIES.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            rows={4}
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            className="admin-input"
          />
        </div>
      </section>

      <section className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
        <h2 className="text-lg font-bold text-[#1a2744]">Category &amp; Filters</h2>
        <p className="text-sm text-gray-500 -mt-2">These fields control storefront category pages and sidebar filters</p>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Shop Categories *</label>
          <p className="text-xs text-gray-500 mb-3">
            Select one or more categories. The product will appear in each selected storefront category.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-64 overflow-y-auto rounded-lg border border-gray-200 p-3">
            {SHOP_CATEGORIES.map((cat) => (
              <label
                key={cat.slug}
                className="flex items-center gap-2 rounded-md px-2 py-2 hover:bg-gray-50 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(cat.slug)}
                  onChange={() => toggleShopCategory(cat.slug)}
                  className="h-4 w-4 rounded border-gray-300 text-amber-500 focus:ring-amber-500"
                />
                <span className="text-sm text-gray-700">{cat.label}</span>
              </label>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-2">
            {selectedCategories.length} categor{selectedCategories.length === 1 ? "y" : "ies"} selected
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Rarity *</label>
            <select
              value={form.rarity}
              onChange={(e) => setForm((f) => ({ ...f, rarity: e.target.value as ProductRarity }))}
              className="admin-input"
            >
              {RARITIES.filter((r) => r.value !== "all").map((r) => (
                <option key={r.value} value={r.value}>{r.label}</option>
              ))}
            </select>
            <p className="text-xs text-gray-500 mt-1">
              Shown in Rarity filter · Auto-suggest from price: {RARITIES.find((r) => r.value === previewRarity)?.label}
            </p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Condition *</label>
            <select
              value={form.condition}
              onChange={(e) => setForm((f) => ({ ...f, condition: e.target.value as ProductCondition }))}
              className="admin-input"
            >
              {CONDITIONS.filter((c) => c.value !== "all").map((c) => (
                <option key={c.value} value={c.value}>{c.label}</option>
              ))}
            </select>
            <p className="text-xs text-gray-500 mt-1">Shown on product cards &amp; Condition filter</p>
          </div>
        </div>
      </section>

      <section className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
        <h2 className="text-lg font-bold text-[#1a2744]">Pricing</h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Selling Price (INR) *</label>
            <input
              type="number"
              required
              min="0"
              step="0.01"
              value={form.price}
              onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
              className="admin-input"
            />
            <p className="text-xs text-gray-500 mt-1">Used in Price Range filter on storefront</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Compare-at Price (optional)</label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={form.compareAtPrice}
              onChange={(e) => setForm((f) => ({ ...f, compareAtPrice: e.target.value }))}
              placeholder="Original / was price"
              className="admin-input"
            />
            <p className="text-xs text-gray-500 mt-1">Shows &quot;Was · Save %&quot; on product cards if higher than selling price</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Stock *</label>
            <input
              type="number"
              required
              min="0"
              step="1"
              value={form.stock}
              onChange={(e) => setForm((f) => ({ ...f, stock: e.target.value }))}
              className="admin-input"
            />
            <p className="text-xs text-gray-500 mt-1">Set to 0 to mark as sold out</p>
          </div>
        </div>
      </section>

      <section className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
        <h2 className="text-lg font-bold text-[#1a2744]">Image &amp; Status</h2>

        <div className="space-y-4">
          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">Product Images *</p>
            <p className="text-xs text-gray-500 mb-3">Add multiple images. The first image is used as the main product photo.</p>
            <div className="flex gap-2 mb-4">
              <button
                type="button"
                onClick={() => setImageSource("upload")}
                className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
                  imageSource === "upload"
                    ? "bg-amber-100 border-amber-400 text-amber-900"
                    : "bg-white border-gray-300 text-gray-600 hover:bg-gray-50"
                }`}
              >
                Upload Images
              </button>
              <button
                type="button"
                onClick={() => setImageSource("url")}
                className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
                  imageSource === "url"
                    ? "bg-amber-100 border-amber-400 text-amber-900"
                    : "bg-white border-gray-300 text-gray-600 hover:bg-gray-50"
                }`}
              >
                Image Links
              </button>
            </div>

            {imageSource === "url" ? (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Add Image URL</label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddImageUrl();
                      }
                    }}
                    placeholder="https://example.com/image.jpg"
                    className="admin-input flex-1"
                  />
                  <button
                    type="button"
                    onClick={handleAddImageUrl}
                    disabled={!urlInput.trim()}
                    className="px-4 py-2 rounded-lg border border-gray-300 text-sm font-medium hover:bg-gray-50 disabled:opacity-50 shrink-0"
                  >
                    Add
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-1">Paste a direct link and click Add for each image</p>
              </div>
            ) : (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Upload from computer</label>
                <label className="admin-upload-zone">
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    multiple
                    onChange={handleImageUpload}
                    disabled={uploading}
                    className="sr-only"
                  />
                  {uploading ? (
                    <span className="text-sm text-gray-600">Uploading...</span>
                  ) : (
                    <>
                      <svg className="w-8 h-8 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                      </svg>
                      <span className="text-sm font-medium text-[#1a2744]">Click to upload images</span>
                      <span className="text-xs text-gray-500 mt-1">Select one or more · JPG, PNG, WEBP, GIF · Max 5MB each</span>
                    </>
                  )}
                </label>
              </div>
            )}
          </div>

          {form.images.length > 0 && (
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">
                {form.images.length} image{form.images.length !== 1 ? "s" : ""} added
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {form.images.map((src, index) => (
                  <div key={`${src}-${index}`} className="relative group rounded-lg border bg-gray-50 p-2">
                    {index === 0 && (
                      <span className="absolute top-2 left-2 z-10 bg-[#1a2744] text-white text-[10px] font-bold uppercase px-2 py-0.5 rounded">
                        Main
                      </span>
                    )}
                    <img
                      src={src}
                      alt={`Product image ${index + 1}`}
                      className="w-full aspect-square object-contain"
                    />
                    <div className="flex gap-1 mt-2">
                      <button
                        type="button"
                        onClick={() => handleMoveImage(index, -1)}
                        disabled={index === 0}
                        className="flex-1 text-xs py-1 rounded border border-gray-300 hover:bg-white disabled:opacity-40"
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMoveImage(index, 1)}
                        disabled={index === form.images.length - 1}
                        className="flex-1 text-xs py-1 rounded border border-gray-300 hover:bg-white disabled:opacity-40"
                      >
                        ↓
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(index)}
                        className="flex-1 text-xs py-1 rounded border border-red-200 text-red-700 hover:bg-red-50"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div>
          <p className="text-sm font-medium text-gray-700 mb-3">Product Status</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <label className="admin-status-option">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))}
              />
              <div>
                <strong>Featured Product</strong>
                <span>Show on homepage featured section</span>
              </div>
            </label>
            <label className="admin-status-option">
              <input
                type="checkbox"
                checked={form.isTrending}
                onChange={(e) => setForm((f) => ({ ...f, isTrending: e.target.checked }))}
              />
              <div>
                <strong>Trending Item</strong>
                <span>Show in homepage Trending Items section</span>
              </div>
            </label>
            <label className="admin-status-option">
              <input
                type="checkbox"
                checked={form.isNewArrival}
                onChange={(e) => setForm((f) => ({ ...f, isNewArrival: e.target.checked }))}
              />
              <div>
                <strong>New Arrival</strong>
                <span>Show blue &quot;New&quot; badge &amp; in New Arrivals page</span>
              </div>
            </label>
          </div>
        </div>
      </section>

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={loading}
          className="bg-[#1a2744] hover:bg-[#243456] text-white font-semibold px-6 py-2.5 rounded-lg transition-colors disabled:opacity-50"
        >
          {loading ? "Saving..." : product ? "Update Product" : "Add Product"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="border border-gray-300 text-gray-700 px-6 py-2.5 rounded-lg hover:bg-gray-50"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
