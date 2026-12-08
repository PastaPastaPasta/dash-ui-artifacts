# govhub: a proposal whose link leads back to Governance says the owner set no description

The page: `/p/3se3Awm1ZUtig5zP9gxaS599HqkPuFHw7vBMVE3JbR3L/1-DSHSTL-FieldSales_EfficiencyEngine`. Its proposal URL is this same page on gov.dashhq.org. It used to say "The owner describes it on their own page: gov.dashhq.org", with a link back to itself.

- `gov-live/`: **https://gov.dashhq.org**, after #108 merged (`e890afe`) and the Pages CD deployed it (bundle `index-pSAqOGtW.js`). About reads "The owner set no description.", with no link and no Website row.
- `new-gov/`: **https://new-gov.dashhq.org**, the redesign preview, built from #87's head `cf157e670ac3753ce2ee9ec940591fd4dc88f817`, which includes the #85 port. The line under the title and the About section both read "The owner set no description.", with no link and no Proposal link row.
- `gov-live-final/`: **https://gov.dashhq.org** again, after the follow-up #109 merged (`653cb62`) and the Pages CD deployed it (bundle `index-ChAjMdW5.js`). The page text is the same.
- `page-*` is the first screen, and `about-*` is the About section only.
- 1440×900 and 390×844 (mobile, touch), 2x, light and dark, en-US, UTC. Live data, captured 2026-12-08 on a boat.dev sandbox with Playwright 1.61.1 (Chromium).
- Checked on every capture: the About text, the links inside About (none), and the Website row count (0).

| File | sha256 (first 16) |
|---|---|
| `gov-live/about-desktop-dark.png` | 82b82fc5cf048dfe |
| `gov-live/about-desktop-light.png` | a49ba68a56785aed |
| `gov-live/about-phone-dark.png` | 5ab0a75271308d57 |
| `gov-live/about-phone-light.png` | 7fec59af458a579f |
| `gov-live-final/about-desktop-dark.png` | 82b82fc5cf048dfe |
| `gov-live-final/about-desktop-light.png` | a49ba68a56785aed |
| `gov-live-final/about-phone-dark.png` | 5ab0a75271308d57 |
| `gov-live-final/about-phone-light.png` | 7fec59af458a579f |
| `gov-live-final/page-desktop-dark.png` | b2af6690922de9a6 |
| `gov-live-final/page-desktop-light.png` | e3ca9f3e74956bfb |
| `gov-live-final/page-phone-dark.png` | 5cc9dd18764db85e |
| `gov-live-final/page-phone-light.png` | fffd12d000c27910 |
| `gov-live/page-desktop-dark.png` | 0139cbecdaeffbf1 |
| `gov-live/page-desktop-light.png` | f8ceb26685ff9b6a |
| `gov-live/page-phone-dark.png` | c9cccd0889d6b365 |
| `gov-live/page-phone-light.png` | 53dc97f49f45da0a |
| `new-gov/about-desktop-dark.png` | f10dda48020b7dd0 |
| `new-gov/about-desktop-light.png` | 86689d114103a709 |
| `new-gov/about-phone-dark.png` | 1730890e95e9727d |
| `new-gov/about-phone-light.png` | bc016bbb20b38dbe |
| `new-gov/page-desktop-dark.png` | 067caf108fa2e8d0 |
| `new-gov/page-desktop-light.png` | 9db9a37d3847d8ee |
| `new-gov/page-phone-dark.png` | 24a63f001da289b1 |
| `new-gov/page-phone-light.png` | 5ef37b3a8cb5e364 |
