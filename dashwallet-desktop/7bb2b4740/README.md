# Device unlock and wallet passphrase sessions

Before: `e18ad4a83f0c6dc9c13e1350614e05f9f9541abc` (main). After: `7bb2b47401eec229ef05c6539b8bd6c2f44624a0`.

These are unscaled element captures from fixture builds of the two revisions in the repository's pinned Playwright Chromium image, 1280 × 820. Labels identify state, theme and revision. All wallets, payment details and provider responses are fixtures. No OS prompts were shown or verified.

- `discovery`: pending DashPay identity discovery immediately after a device unlock.
- `lock` and `legacy`: an older enrolled slot with no native credential, on the lock screen and in Security after passphrase entry. The older renderer ignores the legacy flag.
- `setup`: Windows Hello enrollment and the old generic setup failure versus unsupported attestation and failed verification on the new version.
- `grants`: a 0.1 tDASH payment from Platform within the 0.5 tDASH cap, then a 0.25 tDASH payment exceeding the cap when both grants and fees count. Rust checks the same grant set used for authorization on the new version.
- `routes`: a newly approved 0.1 tDASH payment in progress, then a separate 0.25 tDASH payment with prior automatic consent after a device unlock. Only the latter needs Resume or a passphrase unlock.
- `pay`: the last passphrase timestamp is one hour ahead of the wallet clock, then a separate payment with a generic fixture error from `authorize` rather than a device refusal.
