import { expect, test } from "bun:test";
import { orderTotal } from "../src/cart";

const items = [{ name: "Keyboard", unitPrice: 10000, quantity: 1 }];

test("no code", () => {
  expect(orderTotal(items)).toBe(10000);
});

test("known code, any case", () => {
  expect(orderTotal(items, "welcome10")).toBe(9000);
});

test("unknown code applies no discount", () => {
  expect(orderTotal(items, "BLACKFRIDAY")).toBe(10000);
});
