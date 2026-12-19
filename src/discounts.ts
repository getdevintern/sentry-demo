export interface Discount {
  code: string;
  percent: number;
  /** Omitted means the code never expires. */
  expiresAt?: Date;
}

const DISCOUNTS: Discount[] = [
  { code: "WELCOME10", percent: 10 },
  { code: "SPRING25", percent: 25 },
];

/** A code is expired when `now >= expiresAt`. No `expiresAt` never expires. */
export function isExpired(discount: Discount, now: Date): boolean {
  return discount.expiresAt !== undefined && now.getTime() >= discount.expiresAt.getTime();
}

/** Look up a discount code. Codes are case-insensitive. Expired codes resolve to undefined. */
export function findDiscount(
  code: string,
  now: Date = new Date(),
  discounts: Discount[] = DISCOUNTS,
): Discount | undefined {
  const discount = discounts.find((d) => d.code === code.toUpperCase());
  return discount && !isExpired(discount, now) ? discount : undefined;
}
