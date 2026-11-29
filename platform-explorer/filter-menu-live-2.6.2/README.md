# Live Type-filter menu, Platform Explorer v2.6.2

Captured 2026-11-29 (~02:33 UTC) with headless Chromium (Playwright 1.52) against the live deployments. No local build and no request mocking.

| Network | URL | Footer |
|---|---|---|
| mainnet | https://pe.dashhq.org/identity/DcDBtjRq9dejk1CU7eDaE46damofen6Gp2juQcMQvtx9 | v2.6.2 |
| testnet | https://testnet.pe.dashhq.org/identity/CdkUgf19iMHYzZkMr8YistDuePGF2Lkco8mmjUFjUyWM | v2.6.2 |

Steps: load the page (dark theme, `data-theme="dark"`), stay on the default Transactions tab, wait for network idle plus 3 s, click the visible `button.DataList__HeadMenuBtn[aria-label="Filter: Type"]`, wait for `.DataListHeaderMenu`, and take a viewport screenshot with no further scrolling. Playwright's click scrolls the button into view first.

Desktop: 1440×900 @1x. Phone: 390×844 @2x, mobile and touch emulation.

| Shot | Menu box (CSS px, viewport-relative) | Fully in viewport |
|---|---|---|
| `mainnet-desktop.png` | x 515, y 461, 224×302 | yes |
| `mainnet-phone.png` | x 8, y 433, 224×302 | yes |
| `testnet-desktop.png` | x 506, y 461, 224×302 | yes |
| `testnet-phone.png` | x 8, y 433, 224×302 | yes |

On mainnet (desktop and phone), the first click after the 3 s settle did not open the menu within 5 s. A second click opened it. On testnet, one click was enough.
