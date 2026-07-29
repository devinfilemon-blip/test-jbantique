"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { getProductSubcategorySlugs, getShopCategoryLabel } from "@/lib/categories";
import { formatPrice } from "@/lib/format";
import { getProductCondition, getProductRarity } from "@/lib/product-meta";
import type { Product } from "@/lib/types";
import DeleteProductButton from "./DeleteProductButton";
import ImportExportToolbar from "./ImportExportToolbar";

const RARITY_LABELS: Record<string, string> = {
  common: "Common",
  uncommon: "Uncommon",
  rare: "Rare",
  "very-rare": "Very Rare",
  "extremely-rare": "Extremely Rare",
};

export default function ProductListManager({ products }: { products: Product[] }) {
  const router = useRouter();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [bulkDeleting, setBulkDeleting] = useState(false);

  const allSelected = products.length > 0 && selectedIds.length === products.length;
  const someSelected = selectedIds.length > 0 && !allSelected;

  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);

  const toggleAll = () => {
    setSelectedIds(allSelected ? [] : products.map((product) => product.id));
  };

  const toggleOne = (id: string) => {
    setSelectedIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );
  };

  const handleBulkDelete = async () => {
    if (selectedIds.length === 0) return;

    const label =
      selectedIds.length === 1
        ? "Delete the selected product? This cannot be undone."
        : `Delete ${selectedIds.length} selected products? This cannot be undone.`;

    if (!confirm(label)) return;

    setBulkDeleting(true);

    try {
      const response = await fetch("/api/products", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: selectedIds }),
      });

      if (!response.ok) {
        const data = (await response.json()) as { error?: string };
        alert(data.error ?? "Failed to delete selected products.");
        return;
      }

      setSelectedIds([]);
      router.refresh();
    } finally {
      setBulkDeleting(false);
    }
  };

  return (
    <div className="space-y-4">
      <ImportExportToolbar entity="products" selectedIds={selectedIds} />

      {selectedIds.length > 0 && (
        <div className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-medium text-red-800">
            {selectedIds.length} product{selectedIds.length === 1 ? "" : "s"} selected
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSelectedIds([])}
              className="text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              Clear selection
            </button>
            <button
              type="button"
              onClick={handleBulkDelete}
              disabled={bulkDeleting}
              className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-700 disabled:opacity-50"
            >
              {bulkDeleting ? "Deleting..." : "Delete Selected"}
            </button>
          </div>
        </div>
      )}

      <div className="overflow-x-auto rounded-xl bg-white shadow">
        <table className="w-full min-w-[940px] text-sm">
          <thead className="border-b border-gray-200 bg-gray-50">
            <tr>
              <th className="w-12 px-4 py-3">
                <input
                  type="checkbox"
                  checked={allSelected}
                  ref={(input) => {
                    if (input) input.indeterminate = someSelected;
                  }}
                  onChange={toggleAll}
                  aria-label="Select all products"
                  className="h-4 w-4 rounded border-gray-300 text-amber-500 focus:ring-amber-500"
                />
              </th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">Product</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">Category</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">Filters</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">Price</th>
              <th className="px-4 py-3 text-right font-medium text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {products.map((product) => {
              const categoryLabels = getProductSubcategorySlugs(product)
                .map((slug) => getShopCategoryLabel(slug) ?? slug)
                .join(", ");
              const rarity = getProductRarity(product);
              const condition = getProductCondition(product);
              const isSelected = selectedSet.has(product.id);

              return (
                <tr
                  key={product.id}
                  className={isSelected ? "bg-amber-50/70 hover:bg-amber-50" : "hover:bg-gray-50"}
                >
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleOne(product.id)}
                      aria-label={`Select ${product.name}`}
                      className="h-4 w-4 rounded border-gray-300 text-amber-500 focus:ring-amber-500"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded bg-gray-100">
                        <Image src={product.image} alt={product.name} fill className="object-cover" />
                      </div>
                      <div className="min-w-0">
                        <p className="max-w-[220px] truncate font-medium text-gray-900">
                          {product.name}
                        </p>
                        <p className="mt-0.5 text-xs text-gray-500">
                          {product.country}
                          {product.year ? ` · ${product.year}` : ""}
                        </p>
                        <div className="mt-1 flex flex-wrap gap-1.5">
                          {product.featured && (
                            <span className="rounded bg-amber-100 px-1.5 py-0.5 text-xs text-amber-700">
                              Featured
                            </span>
                          )}
                          {product.isTrending && (
                            <span className="rounded bg-orange-100 px-1.5 py-0.5 text-xs text-orange-700">
                              Trending
                            </span>
                          )}
                          {product.isNewArrival && (
                            <span className="rounded bg-green-100 px-1.5 py-0.5 text-xs text-green-700">
                              New
                            </span>
                          )}
                          {(product.stock ?? 0) <= 0 && (
                            <span className="rounded bg-gray-200 px-1.5 py-0.5 text-xs text-gray-700">
                              Sold Out
                            </span>
                          )}
                          {(product.stock ?? 0) > 0 && (
                            <span className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-700">
                              Stock: {product.stock}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    <p className="font-medium text-gray-900">{categoryLabels}</p>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-col gap-1">
                      <span className="w-fit rounded bg-purple-100 px-2 py-0.5 text-xs text-purple-700">
                        {RARITY_LABELS[rarity] ?? rarity}
                      </span>
                      <span className="w-fit rounded bg-blue-100 px-2 py-0.5 text-xs capitalize text-blue-700">
                        {condition.replace("-", " ")}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-medium text-[#1a2744]">
                    {formatPrice(product.price)}
                    {product.compareAtPrice && product.compareAtPrice > product.price && (
                      <p className="text-xs text-gray-400 line-through">
                        {formatPrice(product.compareAtPrice)}
                      </p>
                    )}
                  </td>
                  <td className="space-x-3 whitespace-nowrap px-4 py-3 text-right">
                    <Link
                      href={`/admin/products/${product.id}/edit`}
                      className="font-medium text-amber-600 hover:text-amber-800"
                    >
                      Edit
                    </Link>
                    <DeleteProductButton id={product.id} name={product.name} />
                  </td>
                </tr>
              );
            })}
            {products.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-12 text-center text-gray-500">
                  No products yet.{" "}
                  <Link href="/admin/products/new" className="text-amber-600 hover:underline">
                    Add your first product
                  </Link>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
