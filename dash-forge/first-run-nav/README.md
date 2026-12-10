# First-run and Explore UX

The left column is dash-forge base `0caaecfd1387e234ca0c0cd62d1d66ddd429a9de`. The right column is head `944a0e8d6c62970d04b5a78cbf53f72c8ef8bb8c`. Each pair shows the same section at a 390 CSS-pixel viewport and 2× display scale, with light and dark preferences. Chromium rendered isolated Forge components with each revision’s Tailwind stylesheet. Shell chrome is omitted. The capture also checked for horizontal overflow at 1280 px.

| Surface | Fixture and observation |
|---|---|
| [Landing actions](welcome.png) | Testnet. The new verification guide link has keyboard focus. |
| [Landing instructions](landing-steps.png) | Expanded first-run steps. A fixed example rate of 50 USD/DASH makes the mainnet equivalent visible. |
| [Funding and storage](start-funding.png) | Mainnet, signed out, with a configured testnet URL. The storage disclosure is expanded. |
| [Installation](start-install.png) · [Guide index](start-guides.png) | The installation guide is reachable in the push step and in Guides. |
| [Empty repo](empty-repo.png) | Signed-in owner of the synthetic empty testnet repo `alice.dash/e2e-cli`. Setup comes before the remote command. |
| [External assignment](assignment.png) | The same addressee-index event for `tools#12`, outside the member scan. The new row links to the issue. |
| [My issues](private-issue.png) · [My pull requests](private-pr.png) | Encrypted issue and pull request fixtures. No content is decrypted in Explore. |
| [Browser inbox](inbox-local.png) · [Configured service](inbox-empty.png) | Same empty inbox, with and without an optional delivery service. |
| [Private inbox threads](inbox-private.png) | Synthetic encrypted rows for `design#1` and `design#2`. |
| [Offline](app-offline.png) · [Chunk failure](app-chunk.png) · [Transport failure](app-outage.png) | Page-boundary output with the browser offline, then online. |
| [Root error](global-chunk.png) | An online chunk failure. The browser’s system appearance was set opposite to the saved theme, exercising the saved preference. |

The fixture supplied SDK responses, session state and fiat rates. Tests exercise owner URL expansion, the organization page title, exact-name submission, delayed fragment scrolling and assignment read counts. All proof used local fixtures with zero Platform writes.
