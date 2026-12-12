# Native quick unlock — DashPay Desktop

Before: PastaPastaPasta/dashwallet-desktop `2e731730d87011095776ebe2f35026bd18cab7d1` (main). After: `426631ab3163ec1e051427ea1ab96025409d7db0` (feat/native-quick-unlock). Both sources were archived and built independently in the project's pinned Playwright container at 1280 × 820, Chromium, en-US. Panels group unscaled fixture screenshots; each header identifies revision, state and theme. No OS dialog or physical device was used. All addresses and activity are fixtures.

| Light and dark panels | What to compare |
| --- | --- |
| unlocking | Placeholder vs the two provider switches before and after enrollment. |
| setup | New passphrase sheets and a failed Hello setup. Windows Hello can use a PIN. |
| availability | Missing provider with and without enrollment, unencrypted wallet and passphrase rotation. |
| payments | Payment authentication on/off. The funded fixture starts at 0.5 DASH. The first after panel follows the change to 1 DASH. |
| prompts | Changing the spend limit, disabling and enabling per-payment authentication. |
| lock | Passphrase-only lock screen, both device options and denial with passphrase fallback. |
| send | Funded fixture sends 0.5 tDASH to Alice with a 226-duff fee. The new device button appears after raising the limit to 1 DASH. The same send with the default limit requires a passphrase. |
| grant | Tools repair confirmation using the tools-stuck-funding fixture. |

`flow.gif` is the Windows Hello fixture run on the after revision in dark mode: enroll, change the limit, lock, unlock and send. No actual funds or biometric data are involved.
