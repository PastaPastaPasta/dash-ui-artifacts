# dashpay/dash#8287 — masternode Details dialog

- Before: exact base `efae978c4cf` (develop). The existing `DescriptionDialog` with `MasternodeEntry::toHtml()`, at its default 1000×500 size.
- After: PR head `1a018269e0e`. The new `MasternodeDetailsDialog`, 1260 px wide with the height fitted to its content, so every card is visible in one image (in the app it opens at up to 800 px tall and scrolls).
- Both were rendered by `test_dash-qt` under `QT_QPA_PLATFORM=minimal:enable_fonts` with the Dash Light and Dark themes loaded. A temporary capture-only test, not part of the PR, built the dialog for two synthetic masternode-list entries from the Qt test fixtures:
  - `evo`: an EvoNode with network and Platform endpoints and a 5% operator reward
  - `shared`: a shared masternode with two shares (400/600 tDASH; this wallet holds share 2), a 100-block early period and a 5 tDASH early-exit penalty, viewed at height 150
- The fixture generates a fresh operator BLS key on every run, so the operator key differs between before and after. All other values are identical.

| File | Shows |
| --- | --- |
| `comparison/before/evo-light.png`, `evo-dark.png` | One HTML text block; the operator key is split into 12-character blocks |
| `comparison/after/evo-light.png`, `evo-dark.png` | Cards per section, raw unbroken values, a copy button per row, "Copy all details" |
| `comparison/before/shared-light.png`, `shared-dark.png` | Share table squeezed into the text block, cut off at the default size |
| `comparison/after/shared-light.png`, `shared-dark.png` | One card per share ("Share 2 (you)"), notes such as "40.0%", "same as refund" and "ended" shown dimmed beside the value |

## Update: PR head `94a9d30f31`

`94a9d30f31` copies share amounts and the early-exit penalty as plain numbers, with the unit moved into the label (for example "Amount (tDASH)"). It also sizes the dialog from its content, capped at 85% of the screen. These captures were rendered the same way, at the size the dialog opens with on a screen large enough to show it all (the headless test screen applies no cap). They supersede `comparison/after/*`:

| File | Shows |
| --- | --- |
| `head-94a9d30f31/evo-light.png`, `evo-dark.png` | EvoNode details at their opening size |
| `head-94a9d30f31/shared-light.png`, `shared-dark.png` | Shared masternode: "Amount (tDASH) 400.00000000", "Early-exit Penalty (tDASH) 5.00000000" |

## Update: PR head `a49522b649`

`a49522b649` reuses already-translated label strings: "Amount (unit)" via `BitcoinUnits::getAmountColumnTitle()`, "Early period" and "Early-exit penalty". These captures were rendered the same way as the `94a9d30f31` ones and supersede them:

| File | Shows |
| --- | --- |
| `head-a49522b649/evo-light.png`, `evo-dark.png` | EvoNode details (unchanged apart from the operator key, which the fixture generates fresh on each run) |
| `head-a49522b649/shared-light.png`, `shared-dark.png` | Shared masternode, now labelled "Early-exit penalty (tDASH)" |

## Update: PR head `9753515587`

`9753515587` replaces `a49522b649` in a force-push: the same commit, which now also reuses the translated "Standby dissolution". These captures supersede `head-a49522b649/*`:

| File | Shows |
| --- | --- |
| `head-9753515587/evo-light.png`, `evo-dark.png` | EvoNode details |
| `head-9753515587/shared-light.png`, `shared-dark.png` | Shared masternode, now labelled "Standby dissolution" |
