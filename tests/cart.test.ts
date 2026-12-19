import { expect, test } from "bun:test";
import { orderTotal } from "../src/cart";

const items = [{ name: "Keyboard", unitPrice: 10000, quantity: 1 }];

test("no code", () => {
  expect(orderTotal(items)).toBe(10000);
});

test("known code, any case", () => {
  expect(orderTotal(items, "welcome10")).toBe(9000);
});

test("valid quantity greater than 1", () => {
  expect(orderTotal([{ name: "Mouse", unitPrice: 2500, quantity: 3 }])).toBe(7500);
});

test("empty list totals 0", () => {
  expect(orderTotal([])).toBe(0);
});

for (const bad of [-1, 0, 1.5, NaN, Infinity, -Infinity]) {
  test(`rejects quantity ${bad}`, () => {
    const badItem = { name: "Bad", unitPrice: 100, quantity: bad };
    for (const list of [[badItem], [badItem, ...items], [...items, badItem]]) {
      expect(() => orderTotal(list)).toThrow(RangeError);
      expect(() => orderTotal(list, "welcome10")).toThrow(RangeError);
    }
    expect(() => orderTotal([badItem])).toThrow(`"Bad": ${bad}`);
  });
}

test("validation happens before discount lookup", () => {
  const bad = { name: "Bad", unitPrice: 100, quantity: -1 };
  expect(() => orderTotal([bad], "no-such-code")).toThrow(RangeError);
});
