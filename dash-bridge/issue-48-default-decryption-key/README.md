# dash-bridge issue 48: default DECRYPTION key

- Before: dashpay/dash-bridge `9bb4b801052cc28ad4ca6953af99437ec28e94e2` (exact base)
- After: dashpay/dash-bridge `e7687c5c9203285d9d615768b1d754394ee14201` (PR head)
- Headless Chromium against the Vite dev server, `?network=testnet&e2e=mock`, mock identity. Desktop 1280x900, mobile 390x844 at 2x, full page.
- `create`: the untouched default create form. `manage`: Add New Key, then the purpose set to ENCRYPTION. After also adds a DECRYPTION key, a purpose the base does not offer.
- Generated throwaway WIFs were replaced with a placeholder before capture.
- light and dark are `prefers-color-scheme` emulation. The app has one dark theme, so they match except that the live "Network healthy" badge had not loaded yet in two shots.
