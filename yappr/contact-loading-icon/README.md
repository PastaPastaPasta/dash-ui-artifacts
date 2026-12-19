# Dash Pay Contacts Follow Loading Spinner — Visual Evidence

- **Repository:** `PastaPastaPasta/yappr`
- **Before (exact base `master`):** `c894cc500a47fb259e2d87b5bb6ce15455daf626`
- **After (full PR head):** `6d1b7a9c6e4e62262ed2e0b5cb1620fa3f479668`
- **Shared fixture:** 3 synthetic unfollowed Dash Pay contacts (`Alice Rivera / @alicerivera`, `Bob Chen / @bobchen`, `FUMcx5TZ...`), with `followService.followUser` held in-flight so the loading state is captured deterministically at 2x DPR (CSS spin paused at 45deg).
- **Viewports & themes:** Desktop `1280x960` and Mobile `390x960`, Dark and Light modes.

## What each pair demonstrates

- `before/desktop-dark.png` vs `after/desktop-dark.png`: Row 2 (`Bob Chen`) loading button replaces the spinning `...` text inside a collapsed outline circle (`58.69px -> 36.02px`) with a crisp white `Loader2` spinner inside the same-width blue pill (`58.69px -> 58.69px`, 0px shift).
- `before/desktop-light.png` vs `after/desktop-light.png`: Same fix in desktop light mode.
- `before/mobile-dark.png` vs `after/mobile-dark.png`: Same fix at 390px mobile width in dark mode.
- `before/mobile-light.png` vs `after/mobile-light.png`: Same fix at 390px mobile width in light mode.
- `before/desktop-dark-follow-all.png` vs `after/desktop-dark-follow-all.png`: Bulk `Follow All` replaces both the row spinning `...` and the footer `Spinner` (whose `border-yappr-500` overrode `border-white`) with matching white `Loader2` spinners.
