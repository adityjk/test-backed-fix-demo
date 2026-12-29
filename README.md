# Test-backed fix demo (Next.js + TypeScript)

A small Next.js checkout used as the public example for my Fiverr gig:
**fix your broken Next.js or TypeScript app, with a test that proves it.**

The app is tiny on purpose: one cart summary function, one page that renders it, and a test suite.
The point is the git history below, which shows the same three steps every order goes through:
a real bug, a test that fails because of it, then a small fix that makes the test pass.

## The bug

Two line items of $30 each make a $60 cart, which is over the $50 free-shipping threshold.
The checkout still charged $5.99 shipping, because `summarizeCheckout()` decided free shipping
from the **first line item only** instead of the full subtotal. Empty carts were charged shipping
for the same reason.

## Proof in the git history

| Commit | What it does | Test result |
| --- | --- | --- |
| `e799fdb` | Checkout page and `summarizeCheckout()` with the bug | no tests yet |
| `54a0e1a` | Failing tests for the two-line cart, SAVE10, and the empty cart | **3 failed, 2 passed** |
| `dcd85c5` | Fix: use the full subtotal, skip shipping for empty carts | **5 passed** |

Before the fix (`npm test` on `54a0e1a`):

```
FAIL  test/checkout.test.ts > summarizeCheckout > ships free when two line items together clear the threshold
AssertionError: expected 599 to be +0 // Object.is equality

Test Files  1 failed (1)
     Tests  3 failed | 2 passed (5)
```

After the fix (`npm test` on `dcd85c5`):

```
 ✓ test/checkout.test.ts (5 tests) 10ms

Test Files  1 passed (1)
     Tests  5 passed (5)
```

See [`FIX-NOTE.md`](./FIX-NOTE.md) for the plain-English handover note that comes with this kind of order.

## Run it

```bash
npm install
npm test        # 5 tests, all passing on main
npm run ci      # typecheck + tests + production build
npm run dev     # http://localhost:3000 shows the checkout page
```

## Files

- `lib/checkout.ts`: cart summary (subtotal, SAVE10, shipping, total).
- `test/checkout.test.ts`: the failing-then-passing tests.
- `app/page.tsx`, `app/layout.tsx`: the checkout page.

No hosted CI: the checks run with `npm run ci` on this machine.
