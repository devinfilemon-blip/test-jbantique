"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { CartItem } from "@/lib/types";

interface CartContextValue {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "jbantique_cart";

function normalizeCartItems(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item): CartItem | null => {
      if (!item || typeof item !== "object") return null;
      const row = item as Partial<CartItem>;
      if (!row.productId || !row.name || typeof row.price !== "number") return null;
      const qty = Number(row.quantity);
      const normalized: CartItem = {
        productId: row.productId,
        name: row.name,
        price: row.price,
        image: row.image ?? "",
        quantity: Number.isFinite(qty) && qty > 0 ? Math.floor(qty) : 1,
      };
      if (typeof row.slug === "string" && row.slug) {
        normalized.slug = row.slug;
      }
      return normalized;
    })
    .filter((item): item is CartItem => item !== null);
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = normalizeCartItems(JSON.parse(stored));
        // Keep any items added before hydration finished (avoids wipe race).
        setItems((current) => {
          if (current.length === 0) return parsed;
          const merged = [...current];
          for (const storedItem of parsed) {
            const idx = merged.findIndex((i) => i.productId === storedItem.productId);
            if (idx === -1) {
              merged.push(storedItem);
            } else {
              merged[idx] = {
                ...storedItem,
                quantity: Math.max(merged[idx].quantity, storedItem.quantity),
              };
            }
          }
          return merged;
        });
      }
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  const addItem = useCallback((item: Omit<CartItem, "quantity">, quantity = 1) => {
    const qty = Math.max(1, Math.floor(Number(quantity) || 1));
    setItems((prev) => {
      const existing = prev.find((i) => i.productId === item.productId);
      if (existing) {
        return prev.map((i) =>
          i.productId === item.productId
            ? {
                ...i,
                slug: item.slug ?? i.slug,
                quantity: i.quantity + qty,
              }
            : i
        );
      }
      return [
        ...prev,
        {
          productId: item.productId,
          slug: item.slug,
          name: item.name,
          price: Number(item.price) || 0,
          image: item.image ?? "",
          quantity: qty,
        },
      ];
    });
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((i) => i.productId !== productId));
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.productId !== productId));
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.productId === productId ? { ...i, quantity } : i))
    );
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const totalItems = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items]
  );

  const totalPrice = useMemo(
    () => items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      totalItems,
      totalPrice,
    }),
    [items, addItem, removeItem, updateQuantity, clearCart, totalItems, totalPrice]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
