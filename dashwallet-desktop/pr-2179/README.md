# DashPay Desktop PR #2179 – Model T

Before: e6fa3b9ed1ac961076a287d57beeb0248bd5dfbf
After: 4c21ddca4df82039b52259da396143760eb4ff5b

Each PNG is two unscaled crops of the same state in light (left) and dark (right) mode. The GIF cycles through the setup screenshots.

Source: independent git archives of both revisions. Chromium fixture builds with apps/desktop/scripts/e2e-docker.sh and a temporary Playwright capture spec, default desktop viewport, English testnet.

no-wallet: welcome, connection, mismatch, comparison, local passphrase and completion. funded: Add a wallet and software PSBT (empty/loaded). watch-only: Receive, message signing and the same 0.5 tDASH payment. Device replies, prompts, signatures and transactions are fixtures. PSBT operations shown at the bottom of the scroll area; the old External signer card affects its height.
