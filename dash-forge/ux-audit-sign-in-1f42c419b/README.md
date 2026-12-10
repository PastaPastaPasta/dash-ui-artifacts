# Dash Forge sign-in comparisons

| Revision | Commit |
|---|---|
| Before | `0caaecfd1387e234ca0c0cd62d1d66ddd429a9de` |
| After | `1f42c419b1a8c314c85aeba2ce6b29f937883d23` |

Each image pairs the same mounted Forge component in Chromium at 390 CSS pixels and 2× pixel density, in light and dark themes. The desktop offer uses 1280 CSS pixels. The captures use each revision’s own components and compiled Tailwind stylesheet. Sheet fragments use the sheet’s content width and padding. The headings outside the captures identify the revision and viewport.

The fixtures use a synthetic wallet response, stored identity and 12 masked words. Unlock fields are empty. The captures isolate component states, including the login route’s content while session restoration is pending. The route test checks whether the global sign-in sheet opened. No network write or hardware passkey ceremony was needed.

| Surface | Evidence |
|---|---|
| Wallet protection and passphrase controls | [Wallet approval completed](wallet.png) |
| Private-repo sign-in guidance | [Mainnet](mainnet.png) · [Testnet](testnet.png) |
| Access a wallet approval can grant | [Scan warning](safety.png) |
| Local and cross-device passkeys | [Sign-in glossary](glossary.png) · [Wrong passkey](wrong-passkey.png) |
| Optional cross-device backup | [Mobile](offer.png) · [Desktop](offer-desktop.png) |
| Locked wallet vault | [Unlock or forget](blocked.png) |
| Lost unlock during renewal | [dg](dg.png) · [Identity import](lock.png) |
| Login route | [Checking the session](resume.png) · [Kept session](signed-in.png) |
| Create an identity | [Masked backup](backup.png) · [Username](name.png) · [Protection](protect.png) |
| Protection choices and errors | [Passkey ready](passkey-ready.png) · [No passkey support](no-passkey.png) · [Passkey could not protect this key](wallet-passkey-error.png) · [Stored keys or settings need protection](held-keys-error.png) |
