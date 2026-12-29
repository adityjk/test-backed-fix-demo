# Fix note (example handover)

**Order scope:** one bug in a Next.js/TypeScript checkout: free shipping applied incorrectly.

**What was wrong**

A cart with two line items of $30 had a $60 subtotal, over the $50 free-shipping threshold, but was
still charged $5.99 shipping. The function that calculates the cart total checked the first line
item's total instead of the whole subtotal. For the same reason, an empty cart was charged $5.99
shipping.

**What changed**

- `lib/checkout.ts`: shipping is free when the merchandise subtotal is at least $50, and empty carts
  pay no shipping.
- `test/checkout.test.ts`: 5 tests (single item, two items, below threshold, SAVE10, empty cart).

**How it was checked**

- The two-line cart test failed before the fix (`expected 599 to be +0`) and passes after.
- Whole suite: 3 failed / 2 passed before, 5 passed after.
- `tsc --noEmit` and `next build` pass.

**Commits**

- `e799fdb` checkout with the bug
- `54a0e1a` failing test that reproduces it
- `dcd85c5` fix

**Not changed:** coupon rules, tax, page layout, dependencies.

**Left out on purpose:** promo codes other than SAVE10, persistence, payment provider. Say the word
if you want a quote for any of those.
