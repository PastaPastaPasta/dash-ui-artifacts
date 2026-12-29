# dashwallet-desktop PR #3180 UI proof

- PR: https://github.com/dashpay/dashpay-desktop/pull/3180
- Before base: `65e758f4c641152d5aebf692df02662d7bd654f5`
- After head: `87ab862348a4f4ce1bfe87bfcee2be93ca0fbab4`
- Environment: headless Chromium in the pinned Playwright Docker image at 1280 × 820, fixture data only, English locale, light and dark themes.
- Capture date: 2026-12-29 UTC.

Each state uses the same `funded` fixture and the same flow. `before/` was captured from the exact PR base and `after/` from the full PR head. Every final PNG was inspected at original resolution before publication.

| State | Before — exact base | After — full PR head | Visible claim |
|---|---|---|---|
| Typed Transfer, light | `before/typed-light.png` | `after/typed-light.png` | The typed amount is visible in the field. The post-change To amount is visible after the quote resolves. |
| Typed Transfer, dark | `before/typed-dark.png` | `after/typed-dark.png` | Same typed-amount comparison in dark mode. |
| Transfer Max form, light | `before/max-form-light.png` | `after/max-form-light.png` | Max remains balance-derived and masked in the form. The after form keeps its fee readable while the balance-derived result stays masked. |
| Transfer Max form, dark | `before/max-form-dark.png` | `after/max-form-dark.png` | Same Max-form comparison in dark mode. |
| Transfer review, light | `before/review-light.png` | `after/review-light.png` | The review changes from masked amount, fee and total to readable exact figures before signing. |
| Transfer review, dark | `before/review-dark.png` | `after/review-dark.png` | Same review comparison in dark mode. |
| Platform Max form, light | `before/platform-max-form-light.png` | `after/platform-max-form-light.png` | Platform whole-balance form remains masked, with the deferred-fee message unchanged. |
| Platform Max form, dark | `before/platform-max-form-dark.png` | `after/platform-max-form-dark.png` | Same Platform form comparison in dark mode. |
| Home discreet state, light | `before/home-light.png` | `after/home-light.png` | The visible discreet Home appearance is unchanged. Pointer, keyboard and assistive-technology behavior is covered by focused browser tests. |
| Home discreet state, dark | `before/home-dark.png` | `after/home-dark.png` | Same unchanged Home appearance in dark mode. |
