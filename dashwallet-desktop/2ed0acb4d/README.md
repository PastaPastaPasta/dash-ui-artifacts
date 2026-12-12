# Device unlock and approval feedback

The panels show fixture data in English, light and dark, using Chromium in the repository’s pinned Playwright image. Each panel labels the unchanged base `4fe5c9e5de41fa870d814c556759c7341de668e2` and the proposed renderer `2ed0acb4dd4f95edb65010a53dd61e3df59b6a8f`. Each revision was built separately. Touch ID is simulated; no OS prompts or real wallet data are shown.

| Panel | Fixture and action |
|---|---|
| Registration | `dashpay-registering-unlock` after device unlock. Keep the draft in the fixture’s runs list to supply the same `waiting: unlock` registration row on both builds. The new action opened the passphrase sheet and disappeared after full unlock. |
| Unreadable | `funded`, 0.1 DASH from Platform. Mark the limit unreadable after the device button appears to exercise `vault.credential_required`. |
| Limit | Same payment. Return the `limit` error on `authorize_set` after the initial eligibility check. |
| I/O | Same payment. Return the `io` error on `authorize_set`. |
| Lock | `funded` on the lock screen. Return `io` on `unlock_with_device`. |
