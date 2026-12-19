import { expect, test } from "bun:test";
import { orderTotal } from "../src/cart";

const items = [{ name: "Keyboard", unitPrice: 10000, quantity: 1 }];

test("no code", () => {
  expect(orderTotal(items)).toBe(10000);
});

test("known code, any case", () => {
  expect(orderTotal(items, "welcome10")).toBe(9000);
});

const itemsOf = (cents: number) => [{ name: "Item", unitPrice: cents, quantity: 1 }];

test("shipping is charged just below the threshold", () => {
  expect(orderTotal(itemsOf(4999))).toBe(5499);
});

test("shipping is free at exactly the threshold", () => {
  expect(orderTotal(itemsOf(5000))).toBe(5000);
});

test("threshold is checked after the discount", () => {
  expect(orderTotal(itemsOf(5200), "WELCOME10")).toBe(5180);
});

test("a discounted amount of exactly the threshold ships free", () => {
  expect(orderTotal(itemsOf(6667), "SPRING25")).toBe(5000);
});
