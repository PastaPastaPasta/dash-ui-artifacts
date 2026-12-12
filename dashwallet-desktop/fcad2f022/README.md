# Device unlock and wallet passphrase sessions

Before: `6bd2a271425d7c012543914685222dd8b5bbedec` (main). After: `fcad2f022abeb8f7fc3a5ff5c11b51a14675b147`.

These are unscaled element captures from fixture builds of the two revisions in the repository's pinned Playwright Chromium image, 1280 × 820, English unless labeled otherwise. Labels identify state, theme and revision. All wallets, payment details and provider responses are fixtures. These images do not show or verify an OS prompt.

- `discovery`: pending DashPay identity discovery immediately after a device unlock.
- `lock` and `legacy`: an older enrolled slot with no native credential, on the lock screen and in Security after passphrase entry. The older renderer ignores the legacy flag.
- `setup`: Windows Hello enrollment and the old generic setup failure versus unsupported attestation and failed verification on the new version.
- `confirm`: a 0.1 tDASH two-step payment from the Platform balance with automatic sending enabled.
- `notes`: the same confirmation warning in all 11 translated locales. Cancel before the funds arrive, because they can be sent automatically on arrival.
- `ready`: a ready automatic payment after device unlock, with the Portuguese and Turkish instructions beside their respective Concluir and Tamamla buttons.
- `routes`: the same payment while moving, then a separate ready 0.25 tDASH payment after a device unlock.
- `pay`: the last passphrase timestamp is one hour ahead of the wallet clock, then a separate payment with a generic fixture error from `authorize` rather than a device refusal.
