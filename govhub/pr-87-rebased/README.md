# govhub PR #87: before and after (rebased stack)

- Before: exact base, #86 head, `b8233f9dd40f21c3b82a517c2a55758a2f815d25`
- After: full PR head, `a1c86dc150ea4b96fbc2d440053907e830c2f0d6`
- Each revision was built on its own with `vite build` (base `/`) and served as a static SPA.
- Shared fixture: the app's built-in demo data (`?fixtures=1`, a recorded mainnet snapshot from 23 Oct 2026 with sample voters). Locale en-US, timezone UTC, service workers blocked.
- Viewports: desktop 1440×900 at 1x, phone 390×844 at 2x (mobile, touch). Light and dark from `prefers-color-scheme`. Full-page captures, so the phone's fixed tab bar shows over content partway down.
- `pairs/` puts before (left) and after (right) side by side at 700 px each. `before/` and `after/` hold the full-resolution captures.

What it shows: plain-word copy on the proposal page: "(estimated)" instead of "(feed estimate)", "N masternodes voted" without the evonode note, and "Proposal link" instead of "Website". The throttled recount and the in-memory recount cache are not visible in demo data; unit and e2e tests cover them.

| File | sha256 (first 16), before | sha256 (first 16), after |
|---|---|---|
| `home-desktop-dark.png` | 83eb7054007ddf8e | 6ce82ec24bacbcd6 |
| `home-desktop-light.png` | fc7d52ef1f88e617 | 0bf4db716a1de6c3 |
| `home-phone-dark.png` | 653314dfccd91c20 | 653314dfccd91c20 |
| `home-phone-light.png` | 7dcf8b0e184a3334 | 7dcf8b0e184a3334 |
| `proposal-desktop-dark.png` | 8d93f35625148e1f | 421bc5e7790d1b52 |
| `proposal-desktop-light.png` | 29962902b37bbd2e | aaa06e281ee160eb |
| `proposal-phone-dark.png` | 4a6c3565983b0ce6 | 2350765d229208cb |
| `proposal-phone-light.png` | 6bc8312599b33b5e | e6d68377cd486c7d |
