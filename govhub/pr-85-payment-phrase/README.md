# govhub #85-#87 with main's #107: a recovery phrase made for the payment

- Captured at the stack's top `c51d5e4fb5e1d564f6774fc6903f7427de3341b9`. The head is now `cb162649d96443da994258377c0b8475d1e31ede`; its only further change closes a CSS layer and gives two other disclosures the shell's style, which don't appear here.
- Demo data with a simulated Dash wallet sign-in (`?walletsim=1&fixtures=1`), en-US, UTC. The capture signs in as the demo identity Alice, fills a proposal up to Pay the fee, and chooses "From any Dash wallet".
- `phrase-words-*`: "Save a recovery phrase for this payment". **The 12 words are masked**: they are key material, even in demo mode. "Download the words" is secondary, and "I saved them" is the primary action.
- `phrase-check-*`: two of the words typed back, with the words hidden. "Continue" is primary (disabled until both match), and "Show the words again" is quiet.
- 1440×900 and 390×844 (mobile, touch), 2x, light and dark. Element screenshots.

| File | sha256 (first 16) |
|---|---|
| `phrase-check-desktop-dark.png` | b4226a1c714236fc |
| `phrase-check-desktop-light.png` | 4692f083977b72a3 |
| `phrase-check-phone-dark.png` | 3b7c30ce7adec3d9 |
| `phrase-check-phone-light.png` | 665d05f43581fead |
| `phrase-words-desktop-dark.png` | 3372695a8e0f27bf |
| `phrase-words-desktop-light.png` | e52a734ed48bac1a |
| `phrase-words-phone-dark.png` | 4aa6e1b5942672bf |
| `phrase-words-phone-light.png` | a60cdb3922e63a40 |
