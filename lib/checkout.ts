export type CartItem = {
  id: string;
  name: string;
  unitPriceCents: number;
  quantity: number;
};

export const FREE_SHIPPING_THRESHOLD_CENTS = 5000;
export const SHIPPING_FLAT_CENTS = 599;

export type CheckoutSummary = {
  subtotalCents: number;
  discountCents: number;
  shippingCents: number;
  totalCents: number;
};

export function summarizeCheckout(items: CartItem[], couponCode?: string): CheckoutSummary {
  const subtotalCents = items.reduce(
    (sum, item) => sum + item.unitPriceCents * item.quantity,
    0,
  );

  const discountCents = couponCode === "SAVE10" ? Math.round(subtotalCents * 0.1) : 0;

  // Free shipping is decided from the full merchandise subtotal.
  const shippingCents =
    subtotalCents === 0 || subtotalCents >= FREE_SHIPPING_THRESHOLD_CENTS
      ? 0
      : SHIPPING_FLAT_CENTS;

  const totalCents = subtotalCents - discountCents + shippingCents;

  return { subtotalCents, discountCents, shippingCents, totalCents };
}
