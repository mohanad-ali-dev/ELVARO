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

## GitHub release follow-up — 09 December 2026

The project owner supplied the approved primary logo separately from the
original photography archive. It is now integrated into the header and footer
at `public/images/logo/elvaro-primary-gold-black.png`.

GitHub Actions CI was added and completed successfully on the public repository:

- Commit: `e5a42bc4ccd945aa7f19d29bea880a71ee43fbeb`
- Run: https://github.com/mohanad-ali-dev/ELVARO/actions/runs/48364780358
- `npm ci`: passed.
- Asset verification: passed; 16 products, 4 collections, 62 JPG originals,
  62 WebP derivatives, 63 manifest image rows, and approved logo found.
- Unit tests: 26 passed, 0 failed.
- SSR route checks: 33 passed, 0 failed.
- Production build: passed.

A later workflow-only commit upgraded the GitHub Actions runtime versions.
The latest CI run, using the upgraded action versions, also passed: https://github.com/mohanad-ali-dev/ELVARO/actions/runs/48365219673

The GitHub Pages deployment workflow is prepared but is manual-dispatch only.
It has not been run; the Project Lead must first select **GitHub Actions** under
Settings → Pages, then trigger **Deploy GitHub Pages** from the Actions tab.

## Remaining release items

- The approved primary logo is now integrated; the interim letter favicon remains.
- Enable GitHub Pages with the GitHub Actions source and run the prepared deployment workflow.
- Complete the Project Lead's visual review and final Phase 2 acceptance.

This document records the correction pass only. It does not declare Phase 2
closed and does not claim a production deployment has been performed.
