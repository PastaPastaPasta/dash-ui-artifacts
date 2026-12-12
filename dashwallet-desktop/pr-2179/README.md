# DashPay Desktop PR #2179 – Model T

Before: 2e731730d87011095776ebe2f35026bd18cab7d1

After: 83e322e0fc0d4b4a1baa390911d6a9add2a95c31

Each PNG is two unscaled crops of the same state in light (left) and dark (right) mode. The GIF cycles through the setup screenshots.

Source: independent git archives of the desktop and Resources trees. Chromium fixture builds with apps/desktop/scripts/e2e-docker.sh and a temporary Playwright capture spec, default desktop viewport, English testnet. The rebased head and the final Rust-only fixes have identical desktop and Resources trees. All 58 full screenshots matched the initial captures byte for byte.

no-wallet: welcome, connection, mismatch, comparison, local passphrase and completion. funded: Add a wallet and software PSBT (empty/loaded). watch-only: Receive, message signing and the same 0.5 tDASH payment. Device replies, prompts, signatures and transactions are fixtures. PSBT operations shown at the bottom of the scroll area; the old External signer card affects its height.
