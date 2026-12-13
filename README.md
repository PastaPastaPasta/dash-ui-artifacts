# DashPay Desktop CoinJoin defaults

Base ca96bd07c28dc77858743c4ef337fa3ec7f659de

Head e498f37f53b334e5386638bf14dcfe9f63e9eecc

Playwright Chromium at 1280 × 960, en-US, testnet fixture data only. The watch-only pair uses watch-only with CoinJoin turned off in both revisions. Join DashPay uses dashpay-no-identity. The other pairs use the funded wallet. Both restore dialogs open with CoinJoin enabled. The light opt-in GIF shows the four successive screens on the head revision at two seconds per frame.

- **Watch-only wallet, CoinJoin off** The wallet explains that it cannot mix and offers no Settings action.
- **Settings ▸ CoinJoin** The feature starts unchecked.
- **CoinJoin** Open Settings replaces Start mixing.
- **Restore defaults** The confirmation explains that mixing stops on this network.
- **Transfer to Mixing** Start mixing is disabled for a transfer of 1.5 tDASH.
- **Join DashPay** Choosing the Dash wallet proceeds to username entry without the mixing prompt.
