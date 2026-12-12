# Desktop lock screen

The left side of each PNG shows base `c56679dd3eb42ae41ded0cf1fb402e6fb7f6a723`. The right side shows head `c596e348841d195ebdddf02fa9cbe2cf60b545eb`. Both builds came from independent archives of dashwallet-desktop. The pinned Playwright Chromium image captured en-US at 2× with the fixture backend and testnet data.

The full Touch ID views show the new header and single action. The detail views use matching crops. The GIFs step through the new form with an empty field, typed text, cleared text and mixing only. The fixture supplies the device provider and enrollment state. There were no hardware prompts.

- At 1280 × 820, the funded fixture uses Touch ID or Windows Hello. Removing the simulated provider at unlock shows unsuccessful authentication. A separate incorrect passphrase shows the attempt count.
- At 920 × 820, the funded fixture delays the device response for the busy state or clears the list of wallets with secrets to hide recovery. The pending report uses `lock-report-pending`.
- At 920 × 600, the locked, throttled, disabled, two-wallet and active mixing fixtures cover the passphrase path, recovery and status messages. The address and QR code come from the locked test wallet.

| State | Light | Dark |
| --- | --- | --- |
| Touch ID | [Compare](touch-light.png) | [Compare](touch-dark.png) |
| Windows Hello | [Compare](hello-light.png) | [Compare](hello-dark.png) |
| Typing a passphrase | [Compare](typed-light.png) | [Compare](typed-dark.png) |
| For mixing only | [Compare](mix-light.png) | [Compare](mix-dark.png) |
| Unlocking | [Compare](busy-light.png) | [Compare](busy-dark.png) |
| Quick unlock unsuccessful | [Compare](denied-light.png) | [Compare](denied-dark.png) |
| Wrong passphrase | [Compare](error-light.png) | [Compare](error-dark.png) |
| Passphrase only | [Compare](locked-light.png) | [Compare](locked-dark.png) |
| Retry delay | [Compare](locked-throttled-light.png) | [Compare](locked-throttled-dark.png) |
| Recovery required | [Compare](locked-disabled-light.png) | [Compare](locked-disabled-dark.png) |
| No stored secrets | [Compare](no-recovery-light.png) | [Compare](no-recovery-dark.png) |
| Mixing continues | [Compare](coinjoin-locked-mixing-light.png) | [Compare](coinjoin-locked-mixing-dark.png) |
| Pending actions | [Compare](lock-report-pending-light.png) | [Compare](lock-report-pending-dark.png) |
| Recovery sheet | [Compare](locked-two-wallets-light.png) | [Compare](locked-two-wallets-dark.png) |
| Quick Receive | [Compare](receive-light.png) | [Compare](receive-dark.png) |
| Action changes at `c596e3488` | [Play](action-light.gif) | [Play](action-dark.gif) |
