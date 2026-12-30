# dashpay/yappr #1248: mobile search results open at the top
iPhone 17 simulator, iOS 27.0. Before: 155cc87b. After: fix/mobile-search-from-top (790bf1e0).
- `*-people-*`: testnet, search `dash`, with a temporary 4 s delay on the people query so it resolves last.
- `before-two-letters` is the mainnet build searching `da`; `after-two-letters` is the testnet build searching `zz`.
