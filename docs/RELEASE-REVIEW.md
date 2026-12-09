# ÉLVARO — Release Review Notes

Date: 09 December 2026
Scope: Programmatic correction pass on the Phase 2 source archive.

## Corrections applied

1. Fixed the cart quantity-limit no-op. Adding to a cart line already at the
   maximum quantity now returns the original cart reference. This prevents
   callers from treating an unchanged cart as a successful update.
2. Fixed wishlist-to-bag behavior at both cart limits. A failed move now keeps
   the item in the wishlist; the StoreContext also gives a specific limit
   message for a full line quantity or a full distinct-line count.
3. Added regression coverage for adding at the quantity limit, adding at the
   distinct-line limit, and moving wishlist items at either limit.
4. Corrected `docs/STATE.md` to match the actual StoreContext state and public
   API, and to document the implemented cross-tab `storage` event listener.
5. Corrected the Shipping Policy wording so it agrees with the cart and demo
   checkout: shipping is not calculated.
6. Updated README and testing documentation for the 26-test suite and the
   verification limitations of this correction pass.

## Verification performed in this review

- `node --test tests/*.test.mjs`: **26 passed, 0 failed**.
- `node scripts/verify-assets.mjs`: catalogue and image checks passed; the
  approved primary logo is still reported missing.
- `node --check` passed for the plain JavaScript service, policy data, and test
  modules.
- `npm ci` could not complete because the npm registry hostname did not resolve
  (`EAI_AGAIN`). Therefore `npm run build` and Vite SSR checks were not rerun
  after the corrections in this environment. The original Phase 2 report's
  successful build and 33-route SSR results remain historical implementation
  evidence, not independently repeated post-fix results.

## Remaining release items

- The approved primary logo file
  `public/images/logo/elvaro-primary-gold-black.png` is not present in the
  uploaded project archive. The existing typographic wordmark and interim
  favicon remain fallbacks; no replacement artwork was fabricated.
- Run `npm ci`, `npm run build`, and `npm run verify` in the project environment
  with network access before deploying the corrected source.
- Complete the Project Lead's visual review and final Phase 2 acceptance.

This document records the correction pass only. It does not declare Phase 2
closed and does not claim a production deployment has been performed.
