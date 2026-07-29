import { COMPANY } from "./company";

export function calculateShipping(subtotal: number): number {
  if (subtotal >= COMPANY.shipping.freeAbove) return 0;
  return COMPANY.shipping.flatRate;
}

export function calculateOrderTotal(subtotal: number): {
  shipping: number;
  total: number;
} {
  const shipping = calculateShipping(subtotal);
  return { shipping, total: subtotal + shipping };
}
