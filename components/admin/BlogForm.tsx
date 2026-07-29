"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { slugifyBlogTitle } from "@/lib/blog-types";
import type { BlogPost } from "@/lib/blog-types";

export default function BlogForm({ post }: { post?: BlogPost }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [imageSource, setImageSource] = useState<"url" | "upload">(() => {
    if (!post?.image) return "upload";
    return post.image.startsWith("/uploads/") ? "upload" : "url";
  });

  const [form, setForm] = useState({
    title: post?.title ?? "",
    slug: post?.slug ?? "",
    excerpt: post?.excerpt ?? "",
    content: post?.content ?? "",
    image: post?.image ?? "",
    published: post?.published ?? false,
  });

  const handleTitleChange = (title: string) => {
    setForm((current) => ({
      ...current,
      title,
      slug: post ? current.slug : slugifyBlogTitle(title),
    }));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError("");

    const body = new FormData();
    body.append("file", file);
    body.append("folder", "blog");

    try {
      const res = await fetch("/api/upload", { method: "POST", body });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to upload image");
        return;
      }
      setForm((current) => ({ ...current, image: data.url }));
    } catch {
      setError("Failed to upload image");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const payload = {
      ...form,
      slug: slugifyBlogTitle(form.slug || form.title),
    };

    try {
      const res = await fetch(post ? `/api/blogs/${post.id}` : "/api/blogs", {
        method: post ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to save blog post");
        return;
      }

      router.push("/admin/blog");
      router.refresh();
    } catch {
      setError("Failed to save blog post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl space-y-6">
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="rounded-xl border border-gray-200 bg-white p-6 space-y-5">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Title *</label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => handleTitleChange(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2"
            required
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">URL Slug *</label>
          <input
            type="text"
            value={form.slug}
            onChange={(e) => setForm((current) => ({ ...current, slug: e.target.value }))}
            className="w-full rounded-lg border border-gray-300 px-3 py-2"
            required
          />
          <p className="mt-1 text-xs text-gray-500">Post URL: /blog/{slugifyBlogTitle(form.slug || form.title) || "your-post"}</p>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Excerpt *</label>
          <textarea
            value={form.excerpt}
            onChange={(e) => setForm((current) => ({ ...current, excerpt: e.target.value }))}
            rows={3}
            className="w-full rounded-lg border border-gray-300 px-3 py-2"
            required
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Content *</label>
          <textarea
            value={form.content}
            onChange={(e) => setForm((current) => ({ ...current, content: e.target.value }))}
            rows={12}
            className="w-full rounded-lg border border-gray-300 px-3 py-2"
            placeholder="Write your article here. Separate paragraphs with a blank line."
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">Cover Image</label>
          <div className="mb-3 flex gap-4 text-sm">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                checked={imageSource === "upload"}
                onChange={() => setImageSource("upload")}
              />
              Upload
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                checked={imageSource === "url"}
                onChange={() => setImageSource("url")}
              />
              Image URL
            </label>
          </div>

          {imageSource === "url" ? (
            <input
              type="url"
              value={form.image}
              onChange={(e) => setForm((current) => ({ ...current, image: e.target.value }))}
              className="w-full rounded-lg border border-gray-300 px-3 py-2"
              placeholder="https://..."
            />
          ) : (
            <label className="admin-upload-zone">
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleImageUpload}
                className="hidden"
              />
              <span>{uploading ? "Uploading..." : "Click to upload cover image"}</span>
            </label>
          )}

          {form.image && (
            <p className="mt-2 break-all text-xs text-gray-500">{form.image}</p>
          )}
        </div>

        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input
            type="checkbox"
            checked={form.published}
            onChange={(e) => setForm((current) => ({ ...current, published: e.target.checked }))}
          />
          Publish this post on the website
        </label>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-amber-500 px-5 py-2.5 font-semibold text-[#0f1a2e] transition-colors hover:bg-amber-400 disabled:opacity-50"
        >
          {loading ? "Saving..." : post ? "Update Post" : "Create Post"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin/blog")}
          className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
