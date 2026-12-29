import { summarizeCheckout, type CartItem } from "../lib/checkout";

const cart: CartItem[] = [
  { id: "coffee", name: "Single-origin coffee beans", unitPriceCents: 3000, quantity: 1 },
  { id: "filters", name: "Paper filters", unitPriceCents: 3000, quantity: 1 },
];

function money(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

export default function Page() {
  const summary = summarizeCheckout(cart, "SAVE10");

  return (
    <main style={{ maxWidth: 560, margin: "0 auto" }}>
      <h1 style={{ fontSize: "1.5rem" }}>Checkout: test-backed fix demo</h1>
      <p>
        This cart has two $30 line items, so the merchandise subtotal is $60 and shipping should be
        free (threshold is $50). The SAVE10 coupon takes 10% off the subtotal.
      </p>
      <ul>
        {cart.map((item) => (
          <li key={item.id}>
            {item.name} x{item.quantity} — {money(item.unitPriceCents * item.quantity)}
          </li>
        ))}
      </ul>
      <table style={{ borderCollapse: "collapse", width: "100%" }}>
        <tbody>
          <tr>
            <td>Subtotal</td>
            <td style={{ textAlign: "right" }}>{money(summary.subtotalCents)}</td>
          </tr>
          <tr>
            <td>SAVE10</td>
            <td style={{ textAlign: "right" }}>-{money(summary.discountCents)}</td>
          </tr>
          <tr>
            <td>Shipping</td>
            <td style={{ textAlign: "right" }}>{money(summary.shippingCents)}</td>
          </tr>
          <tr>
            <td style={{ fontWeight: 700 }}>Total</td>
            <td style={{ textAlign: "right", fontWeight: 700 }}>{money(summary.totalCents)}</td>
          </tr>
        </tbody>
      </table>
      <p style={{ fontSize: "0.9rem", color: "#555" }}>
        Before the fix this page charged $5.99 shipping because the check looked at the first line
        item only. The failing test and the fix are in the git history; run <code>npm test</code> to
        see the suite pass.
      </p>
    </main>
  );
}
