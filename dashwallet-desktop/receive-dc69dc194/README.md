# Receive: choose a balance and save a payment request

PastaPastaPasta/dashwallet-desktop, `fix/receive-pool-requests`.

- Top row: base `93803ac52345a4f70d8db2b739711bcef6b5a70a`.
- Bottom row or only row: head `dc69dc1941faf540fcac72d0201968eef225e841`.
- Light left, dark right. Offscreen Chromium, pinned Playwright 1.65.2, fixture backend only. The 1280×820 views are cropped to Receive; `narrow` shows the full 920×600 window.

`dash`, `platform`, `shielded`, `narrow` compare the balance selector and available controls in the `funded` fixture. `dash-request` shows Rent. The head also has `draft` and `shielded-request` for Tickets and `platform-request` for Dinner. Each uses 1.5 tDASH and the message Friday. `list` compares the saved rows; only Dash could be saved on the base. `requests.gif` steps through the dark head screenshots in order of selection, entry, saved sheets and list.

`receive-fiat` and `receive-requests-fiat` use the `fiat` fixture for USD entry and a saved Dash request. The four `receive-shielded-*` comparisons use the corresponding `shielded-locked`, `shielded-mixing-only`, `shielded-watch-only` and `shielded-syncing` visual fixtures. Only the syncing example has a receiving address ready.
