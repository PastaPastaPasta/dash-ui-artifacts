# dashpay/dash#8381 — Payments Requested before/after

Same regtest datadir, same tip (block 446, `51e58b2ef4be2823476773bcd85517047649736078f4aec69f2b884535de4b84`), same proposal (`b3f4bc7d537288bab3cc3bd249c2613adc8ddc12a4266f740612e15abcdab03f`). Its window is 3144 s wide (20 blocks × 157.2 s, one regtest superblock cycle) and centered on the estimated time of superblock 1500, the way gov.dashhq.org and the proposal wizard build one-payment windows.

| | Build | Payments Requested |
| --- | --- | --- |
| `comparison/before/proposal-details.png` | develop `48362bb2907` (PR base) | 2 |
| `comparison/after/proposal-details.png` | PR head `cf0f902596f` | 1 |

"Payments Left" in the list behind the dialog is 1 in both builds.
