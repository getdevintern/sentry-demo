import { expect, test } from "bun:test";
import { isExpired, findDiscount } from "../src/discounts";

const expiresAt = new Date("2026-06-01T00:00:00Z");
const d = { code: "X", percent: 5, expiresAt };

test("before expiry is valid", () => {
  expect(isExpired(d, new Date("2026-05-31T23:59:59Z"))).toBe(false);
});
test("exactly at expiry is expired", () => {
  expect(isExpired(d, new Date("2026-06-01T00:00:00Z"))).toBe(true);
});
test("after expiry is expired", () => {
  expect(isExpired(d, new Date("2026-06-02T00:00:00Z"))).toBe(true);
});
test("no expiresAt never expires", () => {
  expect(isExpired({ code: "X", percent: 5 }, new Date("2999-01-01T00:00:00Z"))).toBe(false);
});
test("findDiscount stays case-insensitive", () => {
  expect(findDiscount("spring25")?.percent).toBe(25);
});
