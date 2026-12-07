# Dash Forge: top-up sheet after a top-up (fix/topup-sheet-refresh)

Sheet opened by a write that didn't fit: balance 0.009823 tDASH, short by 0.001746 (needs 0.011569), then a top-up from the sheet that answers 0.02173.

- `before/before-open-*`, `before/before-done-*`: exact base 754ad575 `TopUpSheet` with its real `IdentityTopUpFlow`; the top-up call is stubbed to answer 0.02173 (no deposit). After the top-up it still says "short by 0.001746".
- `before/live-testnet-a-50.png`: the same state live on testnet-forge.dashhq.org at 239c9d33 (2026-12-06 re-walk).
- `after/after-open-*`, `after/after-done-*`: PR head 545c7cf5, same fixture: after the top-up, "Your identity's balance (0.02173 DASH) now covers this write." and one Continue button.

Renders: components mounted in jsdom (vitest), markup saved and styled with the dev server's compiled Tailwind CSS, captured in headless Chromium at 1280×800 and 390×844, deviceScaleFactor 2, light and dark. The phrase field is empty in every capture (a placeholder string was typed only in jsdom, never a real phrase).
