# Transfer dropdowns in DashPay Desktop, PR 2226

Playwright 1.65.2, Chromium on Linux at 1280 × 820. Each image is a 580 × 740 crop at the same coordinates. No real wallets were used.

| Directory | Revision |
| --- | --- |
| before | c56679dd3eb42ae41ded0cf1fb402e6fb7f6a723 |
| after | 11736b7cb09ce7f486620422009d941bcb528bda |

Both themes use the funded fixture on Send → Myself for the closed dialog, open To list and open From list. Each dark GIF cycles through those captures in order. The base moves the dialog up and amount down 110 pixels. Both stay in place at the PR head.

The message and unavailable pairs use the shielded-spends-off fixture on Home → Transfer, Platform → Shielded. The short message now reserves space before From opens. Its dropdown scrolls internally to reach the last choice.
