# Standard macOS build: Touch ID

Before: `8adaa3122e86f54edcf11b21a788ad72c521fd54`. After: `8b2819089adf2ccbfd1b693390d3282ae964a9ee`.

These are the app's controls, not native prompts. Chromium in the pinned Playwright image rendered each revision separately in English using the same funded testnet fixture. The renderer code is unchanged. The fixture models the return of the normal macOS release provider on supported hardware: absent before, Touch ID available after. A separate Apple silicon probe checked provider construction without invoking authentication.

- Enrollment: Settings → Security → Unlocking. Before, no provider; after, the toggle starts off. The setup sheet and enabled state are newly reachable in an ordinary macOS build.
- Lock: lock the wallet from the toolbar. The passphrase remains available after enrollment.
- Payment: open the wallet with the passphrase before, Touch ID after. Review the same 0.1 test DASH payment to the fixture payee with the default 0.5 DASH limit, after the countdown. No money moves.
