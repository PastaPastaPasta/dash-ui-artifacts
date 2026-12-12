# Transfer dropdowns in DashPay Desktop

The two builds use the same funded testnet fixture in Playwright Chromium 1.65.2 on Linux at 1280 × 820. Each image is a 580 × 740 crop at the same coordinates on Send → Myself. No real wallet was used.

| Directory | Revision |
| --- | --- |
| before | c56679dd3eb42ae41ded0cf1fb402e6fb7f6a723 |
| after | 73de76246a9636e040f37ebc074ff5566a9bb186 |

Both light and dark show the closed dialog, the open To list and the open From list. The dark GIFs cycle through those captures in order. Before the change, opening either list shifted the dialog up 110 pixels and the amount down 110 pixels. After the change, the dialog and controls stay in place.
