# Spend & buy / Gift cards default scope (desktop All, mobile Nearby)

- **Repository:** `PastaPastaPasta/dashwallet-desktop`
- **Before (exact base `main`):** `d5e5a23c203b3afb694dcc1a18c64888413d8872`
- **After (full PR head):** `f2904472961f23531596820c237d82308072ee30`
- **Fixture:** `scenario=funded&network=mainnet`, deterministic fixture directory (16 merchants total including gift card providers), fresh isolated browser contexts per capture.

| Surface | Before (`d5e5a23c2`) | After (`f29044729`) | Expected visible delta |
| --- | --- | --- | --- |
| Mobile wide/tablet (`1024×768`, `device=ios`, light & dark) | `comparison/before/mobile-tablet-{light,dark}.png` — `All` selected, 16 merchants shown | `comparison/after/mobile-tablet-{light,dark}.png` — `Nearby` selected, prompts for place | Mobile defaults to `Nearby` regardless of viewport width |
| Desktop narrow (`600×900`, desktop, light & dark) | `comparison/before/desktop-narrow-{light,dark}.png` — `Nearby` selected, prompts for place | `comparison/after/desktop-narrow-{light,dark}.png` — `All` selected, 16 merchants including gift cards shown | Desktop defaults to `All` regardless of window width |

Unchanged states verified by automated Playwright tests:
- Desktop regular (`1280×820`): remains `All`.
- Mobile portrait phone (`390×844`, `device=ios`): remains `Nearby`.
