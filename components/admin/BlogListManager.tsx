"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import type { BlogPost } from "@/lib/blog-types";
import { formatDate } from "@/lib/format";
import DeleteBlogButton from "./DeleteBlogButton";

export default function BlogListManager({ posts }: { posts: BlogPost[] }) {
  const router = useRouter();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [bulkDeleting, setBulkDeleting] = useState(false);

  const allSelected = posts.length > 0 && selectedIds.length === posts.length;
  const someSelected = selectedIds.length > 0 && !allSelected;
  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);

  const toggleAll = () => {
    setSelectedIds(allSelected ? [] : posts.map((post) => post.id));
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
        ? "Delete the selected blog post? This cannot be undone."
        : `Delete ${selectedIds.length} selected blog posts? This cannot be undone.`;

    if (!confirm(label)) return;

    setBulkDeleting(true);

    try {
      const response = await fetch("/api/blogs", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: selectedIds }),
      });

      if (!response.ok) {
        const data = (await response.json()) as { error?: string };
        alert(data.error ?? "Failed to delete selected posts.");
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
      {selectedIds.length > 0 && (
        <div className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-medium text-red-800">
            {selectedIds.length} post{selectedIds.length === 1 ? "" : "s"} selected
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
        <table className="w-full min-w-[900px] text-sm">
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
                  aria-label="Select all blog posts"
                  className="h-4 w-4 rounded border-gray-300 text-amber-500 focus:ring-amber-500"
                />
              </th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">Title</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">Status</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">Date</th>
              <th className="px-4 py-3 text-right font-medium text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {posts.map((post) => {
              const isSelected = selectedSet.has(post.id);

              return (
                <tr
                  key={post.id}
                  className={isSelected ? "bg-amber-50/70 hover:bg-amber-50" : "hover:bg-gray-50"}
                >
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleOne(post.id)}
                      aria-label={`Select ${post.title}`}
                      className="h-4 w-4 rounded border-gray-300 text-amber-500 focus:ring-amber-500"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-gray-900">{post.title}</p>
                    <p className="mt-1 text-xs text-gray-500">/blog/{post.slug}</p>
                    <p className="mt-1 line-clamp-2 text-xs text-gray-500">{post.excerpt}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded px-2 py-0.5 text-xs font-medium ${
                        post.published
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-200 text-gray-700"
                      }`}
                    >
                      {post.published ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{formatDate(post.createdAt)}</td>
                  <td className="space-x-3 whitespace-nowrap px-4 py-3 text-right">
                    {post.published && (
                      <Link
                        href={`/blog/${post.slug}`}
                        target="_blank"
                        className="font-medium text-gray-600 hover:text-gray-900"
                      >
                        View
                      </Link>
                    )}
                    <Link
                      href={`/admin/blog/${post.id}/edit`}
                      className="font-medium text-amber-600 hover:text-amber-800"
                    >
                      Edit
                    </Link>
                    <DeleteBlogButton id={post.id} title={post.title} />
                  </td>
                </tr>
              );
            })}
            {posts.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-12 text-center text-gray-500">
                  No blog posts yet.{" "}
                  <Link href="/admin/blog/new" className="text-amber-600 hover:underline">
                    Write your first post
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
