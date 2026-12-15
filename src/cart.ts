import { findDiscount } from "./discounts";

export interface LineItem {
  name: string;
  unitPrice: number;
  quantity: number;
}

/** Order total in cents after an optional discount code. */
export function orderTotal(items: LineItem[], discountCode?: string): number {
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  if (!discountCode) return subtotal;
  const discount = findDiscount(discountCode);
  // Unknown or expired codes have no discount; charge the full subtotal.
  if (!discount) return subtotal;
  return Math.round(subtotal * (1 - discount.percent / 100));
}
