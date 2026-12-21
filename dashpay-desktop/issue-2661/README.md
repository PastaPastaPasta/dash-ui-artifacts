# Selling a username in DashPay Desktop

[PastaPastaPasta/dashpay-desktop issue 2661](https://github.com/PastaPastaPasta/dashpay-desktop/issues/2661)

The images use the fixture backend in Chromium from the Playwright 1.65.2 Noble image. Desktop is 1280 × 820 and phone is 390 × 844 with touch and the compact layout. Each screenshot is available in light and dark. The GIF steps through four captured phone screens and omits credential entry.

| Revision | Source |
| --- | --- |
| Before | 166cacb0094fab2883899ec202213a2e9e6cd8ea |
| After | a5f9ae388fb2bdad699666f9f8e156342b658b4d |

Both builds use the same dashpay-identities fixture. The main identity is the work identity. The other owns alice and alice-art.

| Filename suffix | What it shows |
| --- | --- |
| market | The default For sale view gains Sell a username and marks alice-art as Yours. |
| detail | The wallet can manage alice-art at 1 tDASH where it was previously offered Buy. |
| choose | The new picker offers names from both identities. |
| price, listed | The owner sets a price of 3 tDASH for alice and authorizes the listing. |
| checking, reprice | A held read for alice-art, then the current price and the existing price form. |
| long | A synthetic 63-character name replaces alice-art. |
| empty, updating, unknown | The dashpay-no-username, dashpay-names-updating and dashpay-names-unknown fixtures with a search for bob. |
| offline, changed, missing | The fixture fails an ownership read for alice, changes its owner to the owner of bob-shop, or removes the domain during selection. |

The picker, status messages and price checks are new entry states. The smaller images capture only the sheet. No real identities or funds were used.
