"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Review } from "@/lib/reviews";

export default function ReviewManager({ initialReviews }: { initialReviews: Review[] }) {
  const router = useRouter();
  const [reviews, setReviews] = useState(initialReviews);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ src: "", alt: "" });

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError("");

    const body = new FormData();
    body.append("file", file);
    body.append("folder", "reviews");

    try {
      const res = await fetch("/api/upload", { method: "POST", body });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to upload screenshot");
        return;
      }
      setForm((f) => ({ ...f, src: data.url }));
    } catch {
      setError("Failed to upload screenshot");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to add review");
        return;
      }
      setReviews((prev) => [...prev, data]);
      setForm({ src: "", alt: "" });
      router.refresh();
    } catch {
      setError("Failed to add review");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this review screenshot?")) return;

    const res = await fetch(`/api/reviews/${id}`, { method: "DELETE" });
    if (!res.ok) return;

    setReviews((prev) => prev.filter((r) => r.id !== id));
    router.refresh();
  };

  const moveReview = async (index: number, direction: -1 | 1) => {
    const nextIndex = index + direction;
    if (nextIndex < 0 || nextIndex >= reviews.length) return;

    const ids = [...reviews];
    [ids[index], ids[nextIndex]] = [ids[nextIndex], ids[index]];

    const res = await fetch("/api/reviews/reorder", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ids: ids.map((r) => r.id) }),
    });

    if (!res.ok) return;

    const updated = await res.json();
    setReviews(updated);
    router.refresh();
  };

  return (
    <div className="space-y-8">
      {error && (
        <div className="bg-red-50 text-red-700 px-4 py-3 rounded-lg text-sm border border-red-200">
          {error}
        </div>
      )}

      <section className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-[#1a2744] mb-1">Add Message Screenshot</h2>
        <p className="text-sm text-gray-500 mb-5">
          Upload WhatsApp or message screenshots shown in the homepage review carousel
        </p>

        <form onSubmit={handleAdd} className="space-y-4 max-w-xl">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Screenshot *</label>
            <label className="admin-upload-zone">
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleUpload}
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
                  <span className="text-sm font-medium text-[#1a2744]">Upload message screenshot</span>
                  <span className="text-xs text-gray-500 mt-1">Portrait phone screenshots work best · Max 5MB</span>
                </>
              )}
            </label>
            {form.src && (
              <p className="text-xs text-green-700 mt-2">Uploaded: {form.src}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
            <input
              type="text"
              required
              value={form.alt}
              onChange={(e) => setForm((f) => ({ ...f, alt: e.target.value }))}
              placeholder="e.g. WhatsApp review from Mumbai collector"
              className="admin-input"
            />
          </div>

          {form.src && (
            <div className="relative w-32 aspect-[9/16] rounded-xl overflow-hidden border bg-gray-50">
              <Image src={form.src} alt="Preview" fill className="object-cover object-top" sizes="128px" />
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !form.src}
            className="bg-[#1a2744] hover:bg-[#243456] text-white font-semibold px-6 py-2.5 rounded-lg transition-colors disabled:opacity-50"
          >
            {loading ? "Adding..." : "Add Review Screenshot"}
          </button>
        </form>
      </section>

      <section className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-bold text-[#1a2744]">Carousel Screenshots</h2>
          <p className="text-sm text-gray-500 mt-1">{reviews.length} review(s) on homepage</p>
        </div>

        {reviews.length === 0 ? (
          <p className="px-6 py-12 text-center text-gray-500">No review screenshots yet.</p>
        ) : (
          <ul className="divide-y divide-gray-100">
            {reviews.map((review, index) => (
              <li key={review.id} className="px-6 py-4 flex items-center gap-4">
                <div className="relative w-16 aspect-[9/16] rounded-lg overflow-hidden bg-gray-100 shrink-0 border">
                  <Image src={review.src} alt={review.alt} fill className="object-cover object-top" sizes="64px" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 truncate">{review.alt}</p>
                  <p className="text-xs text-gray-500 mt-0.5 truncate">{review.src}</p>
                  <p className="text-xs text-gray-400 mt-1">Slide {index + 1}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => moveReview(index, -1)}
                    disabled={index === 0}
                    className="px-2 py-1 text-sm border rounded hover:bg-gray-50 disabled:opacity-40"
                    aria-label="Move up"
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    onClick={() => moveReview(index, 1)}
                    disabled={index === reviews.length - 1}
                    className="px-2 py-1 text-sm border rounded hover:bg-gray-50 disabled:opacity-40"
                    aria-label="Move down"
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(review.id)}
                    className="px-3 py-1 text-sm text-red-600 border border-red-200 rounded hover:bg-red-50"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
