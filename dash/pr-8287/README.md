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

## Update: PR head `049bc6ea7a`: compact screens

`049bc6ea7a` adds `fix(qt): fit masternode dialogs to the screen they open on`. `SharedMnSizeFromContent()` now caps the dialog at 85% of the parent window's screen, whatever its size. Before, it used the primary screen and skipped the cap entirely below 640x480, which includes a 1280x800 panel at 2x scaling (640x400 logical).

These captures show the shared masternode Details dialog (the `sharedMasternodeDetails` fixture: two shares, this wallet holds share 2) on a real X11 display (Xvnc with openbox) at a fixed screen size, with the Dash Light theme loaded. A temporary capture-only harness, not part of the PR, ran that one test under `QT_QPA_PLATFORM=xcb` and grabbed the whole screen once the dialog was shown. "Before" is the same build with `src/qt/sharedmnwidgets.cpp` taken from `9753515587`, the previous head.

| File | Shows |
| --- | --- |
| `head-049bc6ea7a/compact-640x400-before.png` | 640x400 screen: the dialog opens at 1000x1058, past both screen edges, with no scroll bar and no buttons in view |
| `head-049bc6ea7a/compact-640x400-after.png` | 640x400 screen: the dialog opens at 544x340 (frame 546x367), scrolls both ways, and Copy all details and Close stay visible |
| `head-049bc6ea7a/compact-1280x720-after.png` | 1280x720 screen: 1000x612 (85% of the height); the share cards scroll (the cap already applied here before this commit) |
