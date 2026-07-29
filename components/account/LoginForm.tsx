"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { savePendingWishlistItem } from "@/context/WishlistContext";

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const wishlistProductId = searchParams.get("wishlist");
  const returnTo = wishlistProductId
    ? searchParams.get("returnTo") || "/account/wishlist"
    : "/";

  const [showRecover, setShowRecover] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [recoverMessage, setRecoverMessage] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [recoverEmail, setRecoverEmail] = useState("");

  const registerHref = wishlistProductId
    ? `/account/register?wishlist=${encodeURIComponent(wishlistProductId)}&returnTo=${encodeURIComponent(returnTo)}`
    : "/account/register";

  const finishLogin = async () => {
    if (wishlistProductId) {
      await savePendingWishlistItem(wishlistProductId);
    }
    router.push(returnTo);
    router.refresh();
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/account/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (!res.ok) {
      const data = await res.json();
      setError(data.error || "Login failed");
      setLoading(false);
      return;
    }

    await finishLogin();
  };

  const handleRecover = async (e: React.FormEvent) => {
    e.preventDefault();
    setRecoverMessage(
      "If an account exists for this email, you will receive password reset instructions."
    );
    setRecoverEmail("");
  };

  return (
    <div className="grid md:grid-cols-2 gap-4 md:gap-6">
      <div className="account-box">
        <h2 className="account-label text-base mb-4">New Customer</h2>
        <p className="text-white text-sm leading-relaxed mb-8">
          By creating an account with our store, you will be able to move through the
          checkout process faster, store multiple shipping addresses, view and track
          your orders in your account and more.
        </p>
        <Link href={registerHref} className="account-btn-outline">
          Create an Account
        </Link>
      </div>

      <div className="account-box">
        {!showRecover ? (
          <div>
            <h2 className="account-label text-base mb-2">Login</h2>
            <p className="text-white text-sm mb-6">
              {wishlistProductId
                ? "Please log in to save this item to your wishlist."
                : "If you have an account with us, please log in."}
            </p>

            <form onSubmit={handleLogin} className="space-y-4">
              {error && (
                <div className="bg-red-900/50 text-red-200 px-4 py-3 text-sm rounded border border-red-400/30">
                  {error}
                </div>
              )}

              <div>
                <div className="flex items-start justify-between mb-2">
                  <label htmlFor="email" className="account-label">
                    E-mail <sup>*</sup>
                  </label>
                  <span className="text-white text-xs">* Required Fields</span>
                </div>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter E-mail"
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
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter Password"
                  className="account-input"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button type="submit" disabled={loading} className="account-btn-outline disabled:opacity-50">
                  {loading ? "Logging in..." : "Login"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowRecover(true)}
                  className="account-link-orange"
                >
                  Lost your password?
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div>
            <h2 className="account-label text-base mb-2">Reset Password</h2>
            <p className="text-white text-sm mb-6">
              We will send you an email to reset your password.
            </p>

            <form onSubmit={handleRecover} className="space-y-4">
              {recoverMessage && (
                <div className="bg-green-900/40 text-green-200 px-4 py-3 text-sm rounded border border-green-400/30">
                  {recoverMessage}
                </div>
              )}

              <div>
                <div className="flex items-start justify-between mb-2">
                  <label htmlFor="recover-email" className="account-label">
                    E-mail <sup>*</sup>
                  </label>
                  <span className="text-white text-xs">* Required Fields</span>
                </div>
                <input
                  id="recover-email"
                  type="email"
                  required
                  value={recoverEmail}
                  onChange={(e) => setRecoverEmail(e.target.value)}
                  placeholder="Enter E-mail"
                  className="account-input"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button type="submit" className="account-btn-outline">
                  Submit
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowRecover(false);
                    setRecoverMessage("");
                  }}
                  className="text-white text-sm"
                >
                  or <span className="account-link-orange">Cancel</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
