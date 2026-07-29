"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export default function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const wishlistProductId = searchParams.get("wishlist");
  const returnTo = searchParams.get("returnTo") || "/account/wishlist";

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/account/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (!res.ok) {
      const data = await res.json();
      setError(data.error || "Registration failed");
      setLoading(false);
      return;
    }

    const loginUrl = wishlistProductId
      ? `/account/login?wishlist=${encodeURIComponent(wishlistProductId)}&returnTo=${encodeURIComponent(returnTo)}`
      : "/account/login";

    router.push(loginUrl);
    router.refresh();
  };

  return (
    <div className="account-box max-w-2xl mx-auto">
      <div className="flex items-start justify-between mb-6">
        <h2 className="account-label text-base">Personal Information</h2>
        <span className="text-white text-xs">* Required Fields</span>
      </div>

      {wishlistProductId && (
        <p className="text-white text-sm mb-5">
          Create an account to save this item to your wishlist.
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        {error && (
          <div className="bg-red-900/50 text-red-200 px-4 py-3 text-sm rounded border border-red-400/30">
            {error}
          </div>
        )}

        <div>
          <label htmlFor="firstName" className="account-label block mb-2">
            First Name <sup>*</sup>
          </label>
          <input
            id="firstName"
            type="text"
            required
            value={form.firstName}
            onChange={(e) => setForm((f) => ({ ...f, firstName: e.target.value }))}
            placeholder="Enter First Name"
            className="account-input"
          />
        </div>

        <div>
          <label htmlFor="lastName" className="account-label block mb-2">
            Last Name <sup>*</sup>
          </label>
          <input
            id="lastName"
            type="text"
            required
            value={form.lastName}
            onChange={(e) => setForm((f) => ({ ...f, lastName: e.target.value }))}
            placeholder="Enter Last Name"
            className="account-input"
          />
        </div>

        <div>
          <label htmlFor="email" className="account-label block mb-2">
            Email <sup>*</sup>
          </label>
          <input
            id="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            placeholder="Enter Email"
            className="account-input"
          />
        </div>

        <div>
          <label htmlFor="password" className="account-label block mb-2">
            Password <sup>*</sup>
          </label>
          <input
            id="password"
            type="password"
            required
            minLength={6}
            value={form.password}
            onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
            placeholder="Enter Password"
            className="account-input"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button type="submit" disabled={loading} className="account-btn-outline disabled:opacity-50">
            {loading ? "Creating..." : "Create"}
          </button>
          <span className="text-white text-sm">
            or{" "}
            <Link href="/" className="account-link-orange">
              Return to Store
            </Link>
          </span>
        </div>
      </form>
    </div>
  );
}
