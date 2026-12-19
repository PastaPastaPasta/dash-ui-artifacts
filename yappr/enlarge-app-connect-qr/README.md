# Yappr UI proof: larger App Connect QR code with error correction L

- **Before (exact base `master`)**: `26ba0c44688127d09d993e6200a55be761f39bc5` (`size=208`, `level="M"`, Version 14 `73x73` for the 358-byte testnet sign-in URI -> `2.85 px/module`)
- **After (PR head `fix/enlarge-app-connect-qr`)**: `c6606f6eef3a1cb260a457be9954378ca81a4442` (`size=272` default, responsive `w-full` tile, `level="L"`, Version 12 `65x65` for the same 358-byte testnet URI -> `4.18 px/module`; Version 14 `73x73` -> `3.73 px/module` for a 442-byte mainnet URI)
- **Fixture**: Real static export built with `npm run build` (`.env.testnet`), `/login/` -> "Sign in with Dash Wallet", `@2x` headless Chromium, zero horizontal overflow across all viewports.

## Pairs
- `before/desktop-light.png` vs `after/desktop-light.png` (`1280x800`, light)
- `before/desktop-dark.png` vs `after/desktop-dark.png` (`1280x800`, dark)
- `before/mobile-390-dark.png` vs `after/mobile-390-dark.png` (`390x844`, dark)
- `before/mobile-320-dark.png` vs `after/mobile-320-dark.png` (`320x667`, dark)
