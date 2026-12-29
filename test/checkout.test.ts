import { describe, expect, it } from "vitest";
import {
  FREE_SHIPPING_THRESHOLD_CENTS,
  SHIPPING_FLAT_CENTS,
  summarizeCheckout,
  type CartItem,
} from "../lib/checkout";

function item(unitPriceCents: number, quantity = 1): CartItem {
  return {
    id: `item-${unitPriceCents}-${quantity}`,
    name: "Test item",
    unitPriceCents,
    quantity,
  };
}

describe("summarizeCheckout", () => {
  it("ships free for a single line item at or above the $50 threshold", () => {
    const summary = summarizeCheckout([item(FREE_SHIPPING_THRESHOLD_CENTS)]);

    expect(summary.shippingCents).toBe(0);
    expect(summary.totalCents).toBe(FREE_SHIPPING_THRESHOLD_CENTS);
  });

  it("ships free when two line items together clear the threshold", () => {
    const summary = summarizeCheckout([item(3000), item(3000)]);

    expect(summary.subtotalCents).toBe(6000);
    expect(summary.shippingCents).toBe(0);
    expect(summary.totalCents).toBe(6000);
  });

  it("charges flat shipping below the threshold", () => {
    const summary = summarizeCheckout([item(2000)]);

    expect(summary.shippingCents).toBe(SHIPPING_FLAT_CENTS);
    expect(summary.totalCents).toBe(2599);
  });

  it("takes 10% off with SAVE10 and still ships free on a $60 cart", () => {
    const summary = summarizeCheckout([item(3000), item(3000)], "SAVE10");

    expect(summary.discountCents).toBe(600);
    expect(summary.shippingCents).toBe(0);
    expect(summary.totalCents).toBe(5400);
  });

  it("does not charge shipping on an empty cart", () => {
    const summary = summarizeCheckout([]);

    expect(summary.subtotalCents).toBe(0);
    expect(summary.shippingCents).toBe(0);
    expect(summary.totalCents).toBe(0);
  });
});
