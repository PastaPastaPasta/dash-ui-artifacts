# Transfer dropdowns in DashPay Desktop

The two builds use the same funded testnet fixture in Playwright Chromium 1.65.2 on Linux at 1280 × 820. Each image is a 580 × 740 crop at the same coordinates on Send → Myself. No real wallet was used.

| Directory | Revision |
| --- | --- |
| before | ea8cd0bbb8e57e0b9178e26d02c0cd02b116994c |
| after | cad0a264761aed81495920b65152cefd8045c029 |

Both light and dark show the closed dialog, the open To list and the open From list. The dark GIFs cycle through those captures in order. Before the change, opening either list shifted the dialog up 110 pixels and the amount down 110 pixels. After the change, the dialog and controls stay in place.
