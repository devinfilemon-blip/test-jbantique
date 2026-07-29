import type { OrderInput, OrderStatus } from "./types";

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending_payment: "Pending Payment",
  paid: "Paid",
  shipped: "Shipped",
  cancelled: "Cancelled",
};

const VALID_STATUSES = new Set<OrderStatus>([
  "pending_payment",
  "paid",
  "shipped",
  "cancelled",
]);

export function validateOrderStatus(status: unknown): status is OrderStatus {
  return typeof status === "string" && VALID_STATUSES.has(status as OrderStatus);
}

export function validateOrderInput(body: Partial<OrderInput>): string | null {
  if (!body.items?.length) return "Cart is empty";
  if (body.subtotal === undefined || body.subtotal < 0) return "Invalid subtotal";
  if (body.shipping === undefined || body.shipping < 0) return "Invalid shipping";
  if (body.total === undefined || body.total < 0) return "Invalid total";

  const addr = body.shippingAddress;
  if (!addr?.name?.trim()) return "Name is required";
  if (!addr?.phone?.trim()) return "Phone number is required";
  if (!addr?.address?.trim()) return "Address is required";
  if (!addr?.state?.trim()) return "State is required";
  if (!addr?.city?.trim()) return "City is required";
  if (!addr?.postcode?.trim()) return "Postcode is required";
  if (!addr?.landmark?.trim()) return "Landmark is required";

  return null;
}
