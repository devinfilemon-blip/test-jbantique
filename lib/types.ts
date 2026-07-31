export type ProductCategory = "banknotes" | "coins" | "accessories";

export type ProductRarity =
  | "common"
  | "uncommon"
  | "rare"
  | "very-rare"
  | "extremely-rare";

export type ProductCondition =
  | "excellent"
  | "very-good"
  | "good"
  | "fair";

export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  description: string;
  image: string;
  images?: string[];
  country: string;
  category: ProductCategory;
  subcategory: string;
  subcategories?: string[];
  year: string;
  rarity: ProductRarity;
  condition: ProductCondition;
  compareAtPrice?: number;
  featured: boolean;
  isNewArrival: boolean;
  isTrending?: boolean;
  stock?: number;
  soldOut?: boolean;
  createdAt: string;
}

export interface CartItem {
  productId: string;
  slug?: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export function slugifyProductName(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export interface ShippingAddress {
  name: string;
  phone: string;
  address: string;
  state: string;
  city: string;
  postcode: string;
  landmark: string;
  differentAddress?: boolean;
  notes?: string;
}

export type OrderStatus = "pending_payment" | "paid" | "shipped" | "cancelled";

export interface Order {
  id: string;
  orderNumber: number;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  shippingAddress: ShippingAddress;
  status: OrderStatus;
  createdAt: string;
}

export interface OrderInput {
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  shippingAddress: ShippingAddress;
}

export interface ProductInput {
  name: string;
  slug?: string;
  price: number;
  description: string;
  image: string;
  images?: string[];
  country: string;
  category: ProductCategory;
  subcategory: string;
  subcategories?: string[];
  year?: string;
  rarity?: ProductRarity;
  condition?: ProductCondition;
  compareAtPrice?: number;
  featured?: boolean;
  isNewArrival?: boolean;
  isTrending?: boolean;
  stock?: number;
  soldOut?: boolean;
}
