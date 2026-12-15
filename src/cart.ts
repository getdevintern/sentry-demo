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
  // Bug: an unknown or expired code returns undefined here.
  return Math.round(subtotal * (1 - discount!.percent / 100));
}
