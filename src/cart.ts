import { findDiscount } from "./discounts";

export interface LineItem {
  name: string;
  unitPrice: number;
  quantity: number;
}

/** Order total in cents after an optional discount code. */
export function orderTotal(items: LineItem[], discountCode?: string): number {
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  return discountCode ? applyDiscount(subtotal, discountCode) : subtotal;
}

/** Subtotal after the discount the code grants. */
function applyDiscount(subtotal: number, code: string): number {
  const discount = findDiscount(code);
  if (!discount) return subtotal;
  return Math.round(subtotal * (1 - discount.percent / 100));
}
