# dashpay/dash#8309: CRLF line endings in wallet stylesheets

- Before: exact base `ea293f143e6109c92f63c8e1517bb0867b5eb300` (develop). `dash-qt --version` reports `v24.1.0-nightly.2026.11.15-679-gea293f143e61`.
- After: PR head `1878c6b7dd46ffef738ac71655cd376d1650b1fd`. `dash-qt --version` reports `v24.1.0-nightly.2026.11.15-680-g1878c6b7dd46`.
- Both binaries were built on Linux x86_64 from the same depends prefix and build directory. The head was an incremental rebuild of the base; it recompiled `guiutil.cpp` and the `dash.qrc` resources.

## Fixture

- Each revision loads CRLF copies of its own four stylesheets (`general`, `light`, `dark` and `traditional`) through `-custom-css-dir`. This reproduces what a CRLF checkout of the bundled files produces. The head copies include the PR's removal of the trailing `/**`.
- Launch flags: `-regtest -uiplatform=windows -server -listen=0 -connect=0 -nowallet`. Each run uses a fresh datadir and a fresh `XDG_CONFIG_HOME` that contains only `theme=Light` or `theme=Dark` and `fAppearanceSetupDone=true`.
- After launch, the RPC creates an empty wallet `w` and mines one block to it. That clears the out-of-sync overlay; the 500 tDASH reward is immature, so the Send page balance is 0. The Send tab is then clicked, and the window is captured at 1200x800 on an Xvnc display with openbox.
- Wallet keys are fresh in each run. None appear on the Send page.

## Files

| File | Shows |
| --- | --- |
| `comparison/before/send-crlf-light.png` | Base, Light: the top bar and every button (Use available balance, Choose..., Send, Clear All, Add Recipient) are solid `#ff0000`, so their labels can't be read. |
| `comparison/after/send-crlf-light.png` | Head, Light: normal Light theme, and every button label is readable. |
| `comparison/before/send-crlf-dark.png` | Base, Dark: the Dark theme isn't applied at all. The page renders with light backgrounds, and the buttons are the same solid red blocks. |
| `comparison/after/send-crlf-dark.png` | Head, Dark: normal Dark theme, and every button label is readable. |

## Cross-checks (not uploaded)

The same procedure was also run with the bundled LF stylesheets (no `-custom-css-dir`) on both revisions. Pixel comparisons using ImageMagick `compare -metric AE`:

- Head CRLF vs head LF, Light: 0 pixels differ. Dark: 14 pixels differ, all in a 4x4 area at (1181,788), which is the animated network-activity icon in the status bar.
- Base LF vs head LF: 0 pixels differ in both themes. With LF files, the PR changes nothing visible, including the removal of the trailing `/**`.

## SHA-256

```
dc1f10b09870ee15d3e9b6a4d0ca6409048fe73a8a4cabcd76e7c337343112d4  comparison/before/send-crlf-light.png
e1efc96c7bae1e367dacc7d345fcbb660d5658b3c46ffd944a951fdb9e2925e2  comparison/before/send-crlf-dark.png
fdd256c6155a7ee25c413c270afc417b91eb40390956baefa43a64f8810cdfc3  comparison/after/send-crlf-light.png
869a420652bf8086ff2eaf7f7d28f1e01edd4817e1ea88ef2365d29e8da94dee  comparison/after/send-crlf-dark.png
```
