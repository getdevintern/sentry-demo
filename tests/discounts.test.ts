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

const table = [
  { code: "OLD", percent: 50, expiresAt },
  { code: "LIVE", percent: 20, expiresAt: new Date("2026-12-01T00:00:00Z") },
];
test("findDiscount returns undefined for an expired code, at and after expiresAt", () => {
  expect(findDiscount("old", new Date("2026-06-01T00:00:00Z"), table)).toBeUndefined();
  expect(findDiscount("old", new Date("2026-07-01T00:00:00Z"), table)).toBeUndefined();
});
test("findDiscount returns an unexpired code", () => {
  expect(findDiscount("old", new Date("2026-05-31T23:59:59Z"), table)?.percent).toBe(50);
  expect(findDiscount("live", new Date("2026-06-02T00:00:00Z"), table)?.percent).toBe(20);
});
