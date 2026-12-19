import { findDiscount } from "./discounts";

export interface LineItem {
  name: string;
  unitPrice: number;
  quantity: number;
}

const SHIPPING_COST = 500;
const FREE_SHIPPING_THRESHOLD = 5000;

/**
 * Order total in cents: the subtotal after an optional discount code, plus
 * shipping. Shipping is flat, free once the discounted amount reaches the
 * threshold, and is not itself discounted.
 */
export function orderTotal(items: LineItem[], discountCode?: string): number {
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const amount = discountCode ? applyDiscount(subtotal, discountCode) : subtotal;
  return amount + shippingFor(amount);
}

/** Shipping in cents for an already-discounted amount. */
function shippingFor(amount: number): number {
  return amount >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
}

/** Subtotal after the discount the code grants. */
function applyDiscount(subtotal: number, code: string): number {
  const discount = findDiscount(code);
  return Math.round(subtotal * (1 - discount!.percent / 100));
}
