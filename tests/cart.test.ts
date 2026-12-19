import { expect, test } from "bun:test";
import { orderTotal } from "../src/cart";

const items = [{ name: "Keyboard", unitPrice: 10000, quantity: 1 }];

test("no code", () => {
  expect(orderTotal(items)).toBe(10000);
});

test("known code, any case", () => {
  expect(orderTotal(items, "welcome10")).toBe(9000);
});

test("unknown code returns plain subtotal", () => {
  expect(orderTotal(items, "NOPE")).toBe(10000);
});

import { orderTotal as orderTotalExpiry } from "../src/cart";
test("orderTotal ignores an expired code and applies a live one", () => {
  const items = [{ name: "a", unitPrice: 1000, quantity: 1 }];
  const table = [{ code: "OLD", percent: 50, expiresAt: new Date("2026-06-01T00:00:00Z") }];
  expect(orderTotalExpiry(items, "OLD", new Date("2026-06-01T00:00:00Z"), table)).toBe(1000);
  expect(orderTotalExpiry(items, "OLD", new Date("2026-05-31T00:00:00Z"), table)).toBe(500);
});
