# Dash Forge funds and header comparisons

The before revision is `0caaecfd1387e234ca0c0cd62d1d66ddd429a9de`. The after revision is `c53b2fc88ca4cd967e0952844337182cca3c7a24`. Each revision supplied its own React components and generated Tailwind CSS. The fixtures mounted the components with synthetic testnet state and saved their rendered DOM for Chrome. The screenshots use a 2× device scale factor in light and dark themes at 390 and 1280 CSS pixels. Crops focus on the relevant controls.

The signed-in funds fixture has a balance of 0.000099 DASH, a 0.01 DASH key budget and an October 1, 2026 expiry. The balance admission example requires 0.002 DASH. The header, branch action and search controls share a synthetic repo shell. The renewal comparison clicks the identity-file button with key #6 in a funded test session. No credentials were entered and no transactions were sent.

| Surface | Phone | Desktop |
|---|---|---|
| Header, banner, slash hints and Restore price | [390 px](390-header.png) | [1280 px](1280-header.png) |
| Account menu | [390 px](390-menu.png) | [1280 px](1280-menu.png) |
| Navigation drawer | [390 px](390-drawer.png) | Mobile only |
| Destination of the funds pill | [390 px](390-pill.png) | [1280 px](1280-pill.png) |
| Key sheet with insufficient balance for renewal | [390 px](390-key.png) | [1280 px](1280-key.png) |
| Balance below a write's admission requirement | [390 px](390-admission.png) | [1280 px](1280-admission.png) |
| Identity-file renewal destination | [390 px](390-renew.png) | [1280 px](1280-renew.png) |
| Keyboard help | [390 px](390-help.png) | [1280 px](1280-help.png) |

The original mobile header extended eight CSS pixels past the viewport. The same head fixture fits within 390 pixels in both themes.
