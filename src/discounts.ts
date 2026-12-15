export interface Discount {
  code: string;
  percent: number;
}

const DISCOUNTS: Discount[] = [
  { code: "WELCOME10", percent: 10 },
  { code: "SPRING25", percent: 25 },
];

/** Look up a discount code. Codes are case-insensitive. */
export function findDiscount(code: string): Discount | undefined {
  return DISCOUNTS.find((discount) => discount.code === code.toUpperCase());
}
