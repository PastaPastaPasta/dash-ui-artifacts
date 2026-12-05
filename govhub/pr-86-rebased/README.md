# govhub PR #86: before and after (rebased stack)

- Before: exact base, #85 head, `e7482f7d022357d3a73919c8967b6c5f043d1674`
- After: full PR head, `b8233f9dd40f21c3b82a517c2a55758a2f815d25`
- Each revision was built on its own with `vite build` (base `/`) and served as a static SPA.
- Shared fixture: the app's built-in demo data (`?fixtures=1`, a recorded mainnet snapshot from 23 Oct 2026 with sample voters). Locale en-US, timezone UTC, service workers blocked.
- Viewports: desktop 1440×900 at 1x, phone 390×844 at 2x (mobile, touch). Light and dark from `prefers-color-scheme`. Full-page captures, so the phone's fixed tab bar shows over content partway down.
- `pairs/` puts before (left) and after (right) side by side at 700 px each. `before/` and `after/` hold the full-resolution captures.

What it shows: the colour pass only. Radar's navy-slate dark surfaces, green for passing and funded, solid blue only on primary actions (Sign in, New proposal), the white light bar, neutral filters and tabs, and the green Mainnet dot.

| File | sha256 (first 16), before | sha256 (first 16), after |
|---|---|---|
| `home-desktop-dark.png` | cccccd97043b1365 | 83eb7054007ddf8e |
| `home-desktop-light.png` | 75f079106cdf9e7f | fc7d52ef1f88e617 |
| `home-phone-dark.png` | 40637ae6a58eb165 | 653314dfccd91c20 |
| `home-phone-light.png` | 7c24778e1004cb82 | 7dcf8b0e184a3334 |
| `names-desktop-dark.png` | d7a806144e186b10 | 914759eabe1aee6a |
| `names-desktop-light.png` | 197cbe26e55cbef0 | 22746772835d9c23 |
| `names-phone-dark.png` | b4bfc3a0a7d6669e | 2e0a42cb72eb79be |
| `names-phone-light.png` | 7fd7846d594b82ba | 646920d9325bda3b |
| `proposal-desktop-dark.png` | 6e808da8269713e2 | 8d93f35625148e1f |
| `proposal-desktop-light.png` | 99e2b2adfbc55864 | 29962902b37bbd2e |
| `proposal-phone-dark.png` | 27190e15ebfa0e3e | 4a6c3565983b0ce6 |
| `proposal-phone-light.png` | 58e023504d0c18cd | 6bc8312599b33b5e |
