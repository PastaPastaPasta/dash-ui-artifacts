# Desktop visual baseline evidence

- before/ contains actual renders from 644fc301252830d0ee10c4ec6f2d615d61a58efe.
- after/ contains actual renders from d55c789346b42ec85544117a060f1ca75c065c4a.
- reference/ contains stale, previously committed references from 644fc301252830d0ee10c4ec6f2d615d61a58efe.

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
