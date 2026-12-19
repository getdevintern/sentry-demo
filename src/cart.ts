import { findDiscount, type Discount } from "./discounts";

export interface LineItem {
  name: string;
  unitPrice: number;
  quantity: number;
}

/** Order total in cents after an optional discount code. */
export function orderTotal(
  items: LineItem[],
  discountCode?: string,
  now: Date = new Date(),
  discounts?: Discount[],
): number {
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  return discountCode ? applyDiscount(subtotal, discountCode, now, discounts) : subtotal;
}

/** Subtotal after the discount the code grants. */
function applyDiscount(subtotal: number, code: string, now: Date, discounts?: Discount[]): number {
  const discount = findDiscount(code, now, discounts);
  if (!discount) return subtotal;
  return Math.round(subtotal * (1 - discount.percent / 100));
}
