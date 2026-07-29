import {
  parseBoolean,
  parseJsonValue,
  parseNumber,
  parseOptionalNumber,
  toCsv,
} from "./csv";
import type { Order, OrderItem, Product, ProductInput, ShippingAddress } from "./types";

export const PRODUCT_CSV_HEADERS = [
  "id",
  "name",
  "price",
  "description",
  "image",
  "images",
  "country",
  "category",
  "subcategory",
  "subcategories",
  "year",
  "rarity",
  "condition",
  "compareAtPrice",
  "featured",
  "isNewArrival",
  "isTrending",
  "stock",
  "soldOut",
  "createdAt",
] as const;

export const ORDER_CSV_HEADERS = [
  "id",
  "orderNumber",
  "subtotal",
  "shipping",
  "total",
  "status",
  "createdAt",
  "shippingName",
  "shippingPhone",
  "shippingAddress",
  "shippingState",
  "shippingCity",
  "shippingPostcode",
  "shippingLandmark",
  "shippingNotes",
  "items",
] as const;

export function productToExportRow(product: Product): Record<string, unknown> {
  return {
    id: product.id,
    name: product.name,
    price: product.price,
    description: product.description,
    image: product.image,
    images: JSON.stringify(product.images ?? []),
    country: product.country,
    category: product.category,
    subcategory: product.subcategory,
    subcategories: JSON.stringify(product.subcategories ?? [product.subcategory]),
    year: product.year,
    rarity: product.rarity,
    condition: product.condition,
    compareAtPrice: product.compareAtPrice ?? "",
    featured: product.featured,
    isNewArrival: product.isNewArrival,
    isTrending: product.isTrending ?? false,
    stock: product.stock ?? 0,
    soldOut: product.soldOut ?? false,
    createdAt: product.createdAt,
  };
}

export function productsToCsv(products: Product[]): string {
  return toCsv(
    products.map(productToExportRow),
    [...PRODUCT_CSV_HEADERS]
  );
}

export function productsToJson(products: Product[]): string {
  return JSON.stringify(
    {
      version: 1,
      exportedAt: new Date().toISOString(),
      type: "products",
      count: products.length,
      items: products,
    },
    null,
    2
  );
}

export function csvRowToProductInput(row: Record<string, string>): ProductInput & { id?: string } {
  const images = parseJsonValue<string[]>(row.images, []);
  const imageList = images.length > 0 ? images : row.image ? [row.image] : [];
  const subcategories = parseJsonValue<string[]>(row.subcategories, row.subcategory ? [row.subcategory] : []);

  return {
    id: row.id?.trim() || undefined,
    name: row.name?.trim() ?? "",
    price: parseNumber(row.price),
    description: row.description ?? "",
    image: imageList[0] ?? "",
    images: imageList.length > 1 ? imageList : undefined,
    country: row.country?.trim() ?? "",
    category: row.category as ProductInput["category"],
    subcategory: subcategories[0] ?? row.subcategory?.trim() ?? "",
    subcategories,
    year: row.year?.trim() || undefined,
    rarity: row.rarity as ProductInput["rarity"],
    condition: row.condition as ProductInput["condition"],
    compareAtPrice: parseOptionalNumber(row.compareAtPrice),
    featured: parseBoolean(row.featured),
    isNewArrival: parseBoolean(row.isNewArrival),
    isTrending: parseBoolean(row.isTrending),
    stock: parseOptionalNumber(row.stock),
    soldOut: parseBoolean(row.soldOut),
  };
}

export function orderToExportRow(order: Order): Record<string, unknown> {
  const address = order.shippingAddress;
  return {
    id: order.id,
    orderNumber: order.orderNumber,
    subtotal: order.subtotal,
    shipping: order.shipping,
    total: order.total,
    status: order.status,
    createdAt: order.createdAt,
    shippingName: address.name,
    shippingPhone: address.phone,
    shippingAddress: address.address,
    shippingState: address.state,
    shippingCity: address.city,
    shippingPostcode: address.postcode,
    shippingLandmark: address.landmark,
    shippingNotes: address.notes ?? "",
    items: JSON.stringify(order.items),
  };
}

export function ordersToCsv(orders: Order[]): string {
  return toCsv(
    orders.map(orderToExportRow),
    [...ORDER_CSV_HEADERS]
  );
}

export function ordersToJson(orders: Order[]): string {
  return JSON.stringify(
    {
      version: 1,
      exportedAt: new Date().toISOString(),
      type: "orders",
      count: orders.length,
      items: orders,
    },
    null,
    2
  );
}

export function csvRowToOrderImport(row: Record<string, string>): Order {
  const shippingAddress: ShippingAddress = {
    name: row.shippingName ?? "",
    phone: row.shippingPhone ?? "",
    address: row.shippingAddress ?? "",
    state: row.shippingState ?? "",
    city: row.shippingCity ?? "",
    postcode: row.shippingPostcode ?? "",
    landmark: row.shippingLandmark ?? "",
    notes: row.shippingNotes || undefined,
  };

  return {
    id: row.id?.trim() || crypto.randomUUID(),
    orderNumber: parseNumber(row.orderNumber),
    subtotal: parseNumber(row.subtotal),
    shipping: parseNumber(row.shipping),
    total: parseNumber(row.total),
    status: (row.status as Order["status"]) || "pending_payment",
    createdAt: row.createdAt || new Date().toISOString(),
    shippingAddress,
    items: parseJsonValue<OrderItem[]>(row.items, []),
  };
}

export function normalizeImportedProducts(payload: unknown): (ProductInput & { id?: string })[] {
  if (Array.isArray(payload)) {
    return payload as (ProductInput & { id?: string })[];
  }

  if (
    payload &&
    typeof payload === "object" &&
    "items" in payload &&
    Array.isArray((payload as { items: unknown }).items)
  ) {
    return (payload as { items: (ProductInput & { id?: string })[] }).items;
  }

  return [];
}

export function normalizeImportedOrders(payload: unknown): Order[] {
  if (Array.isArray(payload)) {
    return payload as Order[];
  }

  if (
    payload &&
    typeof payload === "object" &&
    "items" in payload &&
    Array.isArray((payload as { items: unknown }).items)
  ) {
    return (payload as { items: Order[] }).items;
  }

  return [];
}
