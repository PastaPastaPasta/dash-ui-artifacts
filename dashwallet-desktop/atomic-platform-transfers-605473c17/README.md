# DashPay Desktop — Core and Platform address transfers

Before: `1e9139333e96330298639543585ed0a17f663c61` (main). After: `605473c177d7591e8fc86d6dbee638d6021efdb5` (t3/atomic-platform-transfers).

Each revision was built separately using the repository's pinned Chromium fixture runner at 1160 × 940. The same synthetic `funded` wallet, fixed at noon on October 6, 2026, has the added records from `activity-platform-funding.spec.ts`. All addresses, IDs and balances are fixture data. Each filename ends in `-light.png` or `-dark.png`.

| File prefix | Fixture and visible change |
| --- | --- |
| overview | Home's five recent entries: the completed and pending adds each take one slot instead of two. |
| tx | Activity's Today group: two matching receipt rows disappear; the separate 0.05 return to Core (txid `ef` repeated 32 times) stays one entry. |
| detail | Completed funding (`ab` repeated 32 times): the Core lock of 0.02 tDASH and the Platform credit of 0.0198 tDASH share one detail sheet. |
| pending | Pending funding (`cd` repeated 32 times): a confirmed 0.03 tDASH Core lock no longer implies the Platform credit has settled. |
