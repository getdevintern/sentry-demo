import * as Sentry from "@sentry/bun";
import { orderTotal } from "./cart";

Sentry.init({ dsn: process.env.SENTRY_DSN, environment: "demo" });

const items = [
  { name: "Mechanical keyboard", unitPrice: 12900, quantity: 1 },
  { name: "USB-C cable", unitPrice: 1500, quantity: 2 },
];

// A customer types a code that doesn't exist.
const code = process.argv[2] ?? "BLACKFRIDAY";

try {
  const total = orderTotal(items, code);
  console.log(`Total: $${(total / 100).toFixed(2)}`);
} catch (error) {
  Sentry.captureException(error);
  console.error("Checkout failed:", error);
  await Sentry.flush(5000);
  process.exit(1);
}
