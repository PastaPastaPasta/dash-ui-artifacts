# Desktop visual baseline evidence

- before/ contains actual renders from b6d447fa301bfa1aa1ea3573bf664673c71f2f1d.
- after/ contains actual renders from 074511a5c6faa5e352794bf5ad49addf504e7f27.
- reference/ contains stale, previously committed references from b6d447fa301bfa1aa1ea3573bf664673c71f2f1d.

Both captures use the same fixture states in Chromium in the pinned Playwright image at 1280 × 820.

| Fixture screenshot | State |
| --- | --- |
| `{light,dark}-dashpay-join.png` | Join DashPay with Shielded funds ready |
| `{light,dark}-dashpay-join-shortfall.png` | Join DashPay with a Shielded funding shortfall |
| `{light,dark}-dashpay-join-waiting.png` | Join DashPay while the wallet syncs |
| `{light,dark}-dashpay-voting-info.png` | Username voting info over the readiness card |
| `{light,dark}-dashpay-faq.png` | DashPay FAQ over the readiness card |
| `{light,dark}-contacts.png` | Contacts with the Marketplace sidebar item |
| `{light,dark}-txDetail.png` | Transaction details with a private note field |

[All failing cases on main](main-failures.md)
