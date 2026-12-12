# Device unlock and wallet passphrase sessions

Before: `9fcc3c3108e693f35d24c59b6c1d43d78c3adf24` (main). After: `8c9f8d8c37fe37d806968f867f5f0890692261d0`.

These are unscaled element captures from fixture builds of the two revisions in the repository's pinned Playwright Chromium image, 1280 × 820, en-US. Labels identify state, theme and revision. All wallets, payment details and provider responses are fixtures. These images do not show or verify an OS prompt.

- `discovery`: pending DashPay identity discovery immediately after a device unlock.
- `lock` and `legacy`: an older enrolled slot with no native credential, on the lock screen and in Security after passphrase entry. The older renderer ignores the legacy flag.
- `setup`: Windows Hello enrollment and the old generic setup failure versus unsupported attestation and failed verification on the new version.
- `confirm`: a 0.1 tDASH two-step payment from the Platform balance with automatic sending enabled.
- `routes`: the same payment while moving, then a separate ready 0.25 tDASH payment after a device unlock.
- `pay`: the last passphrase timestamp is one hour ahead of the wallet clock, then a separate payment with a generic fixture error from `authorize` rather than a device refusal.
