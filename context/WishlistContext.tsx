"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useRouter } from "next/navigation";

interface WishlistContextValue {
  productIds: string[];
  isLoggedIn: boolean;
  loading: boolean;
  isWishlisted: (productId: string) => boolean;
  toggleWishlist: (productId: string) => Promise<void>;
  refreshWishlist: () => Promise<void>;
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [productIds, setProductIds] = useState<string[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  const refreshWishlist = useCallback(async () => {
    try {
      const meRes = await fetch("/api/account/me");
      const meData = await meRes.json();
      const loggedIn = Boolean(meData.customer);

      setIsLoggedIn(loggedIn);
      if (!loggedIn) {
        setProductIds([]);
        return;
      }

      const wishlistRes = await fetch("/api/wishlist");
      if (!wishlistRes.ok) {
        setProductIds([]);
        return;
      }

      const wishlistData = await wishlistRes.json();
      setProductIds(Array.isArray(wishlistData.productIds) ? wishlistData.productIds : []);
    } catch {
      setIsLoggedIn(false);
      setProductIds([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshWishlist();
  }, [refreshWishlist]);

  const toggleWishlist = useCallback(
    async (productId: string) => {
      if (!isLoggedIn) {
        router.push(
          `/account/login?wishlist=${encodeURIComponent(productId)}&returnTo=${encodeURIComponent("/account/wishlist")}`
        );
        return;
      }

      const previousIds = productIds;
      const isSaved = previousIds.includes(productId);
      const nextIds = isSaved
        ? previousIds.filter((id) => id !== productId)
        : [...previousIds, productId];
      setProductIds(nextIds);

      try {
        const res = await fetch(
          isSaved ? `/api/wishlist/${productId}` : "/api/wishlist",
          {
            method: isSaved ? "DELETE" : "POST",
            headers: isSaved ? undefined : { "Content-Type": "application/json" },
            body: isSaved ? undefined : JSON.stringify({ productId }),
          }
        );

        if (!res.ok) {
          setProductIds(previousIds);
        }
      } catch {
        setProductIds(previousIds);
      }
    },
    [isLoggedIn, productIds, router]
  );

  const value = useMemo(
    () => ({
      productIds,
      isLoggedIn,
      loading,
      isWishlisted: (productId: string) => productIds.includes(productId),
      toggleWishlist,
      refreshWishlist,
    }),
    [productIds, isLoggedIn, loading, toggleWishlist, refreshWishlist]
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within WishlistProvider");
  return ctx;
}

export async function savePendingWishlistItem(productId: string) {
  await fetch("/api/wishlist", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ productId }),
  });
}
