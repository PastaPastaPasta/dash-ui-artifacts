# Native quick unlock — DashPay Desktop

Before: PastaPastaPasta/dashwallet-desktop `cdd2012cd1041a4eaed4f83875ed7c43f6435b0c` (main). After: `0d9f95e855d46c569998f640068b4455074c016a` (feat/native-quick-unlock, PR #2177). Both sources were archived and built independently in the project's pinned Playwright container at 1280 × 820, Chromium, en-US. Only capture instrumentation was added to the archives. Panels group unscaled fixture screenshots; each header identifies revision, state and theme. No OS dialog or physical device was used. All addresses and activity are fixtures. Ordinary macOS builds keep Touch ID off pending B4.

| Light and dark panels | What to compare |
| --- | --- |
| unlocking | Placeholder vs the two provider switches before and after enrollment. |
| setup | New passphrase sheets and a failed Hello setup. Windows Hello can use a PIN. |
| recovery | Unsupported vs transient attestation failure, and the removal prompt for legacy enrollment. |
| discovery | Identity still unsettled after opening the wallet. The base shows the card after passphrase unlock; the new device session offers an explicit passphrase upgrade. |
| routes | Two-step confirmation and moving status for 0.1 tDASH, then a separate ready 0.25 tDASH fixture on Home. After device unlock, Finish is available but the payment is not sent automatically. |
| availability | Missing provider with and without enrollment, unencrypted wallet and passphrase rotation. |
| payments | Payment authentication on/off. The funded fixture starts at 0.5 DASH. The first after panel follows the change to 1 DASH. |
| prompts | Changing the spend limit, disabling and enabling per-payment authentication. |
| lock | Passphrase-only lock screen, both device options and denial with passphrase fallback. |
| send | Funded fixture sends 0.5 tDASH to Alice with a 226-duff fee. The new device button appears after raising the limit to 1 DASH. The same send with the default limit requires a passphrase. |
| grant | Tools repair confirmation using the tools-stuck-funding fixture. |

`flow.gif` is the Windows Hello fixture run on the after revision in dark mode: enroll, change the limit, lock, unlock and send. No actual funds or biometric data are involved.
