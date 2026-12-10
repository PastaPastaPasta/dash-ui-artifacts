# Wallet approval and private-repository sign-in

These captures show the revised wording at Dash Forge commit `74a2cfda8b424e550738c8154da1b99a8d2ad8d9`. The preceding review revision was `1f42c419b1a8c314c85aeba2ce6b29f937883d23`.

| Surface | Light theme | Dark theme |
|---|---|---|
| Wallet approval details | ![Approval details, light](safety-light.png) | ![Approval details, dark](safety-dark.png) |
| Mainnet private-repo sign-in | ![Private-repo sign-in, light](mainnet-light.png) | ![Private-repo sign-in, dark](mainnet-dark.png) |

The fixtures mounted the real scan warning with settings sync enabled and the real sign-in dialog with a private-repo intent on mainnet. Each image shows the relevant fragment at 390 CSS pixels and 2× density using the application's compiled Tailwind styles and dialog padding. The fixtures used no real identity, wallet approval or network write. The dg retry is covered by a two-vault component test.
