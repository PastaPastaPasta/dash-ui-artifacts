# govhub PR #85: before and after (rebased stack)

- Before: exact base, main (after #98), `19550e22dbe47496a33bca9e7ed4ed9e1ed04085`
- After: full PR head, `e7482f7d022357d3a73919c8967b6c5f043d1674`
- Each revision was built on its own with `vite build` (base `/`) and served as a static SPA.
- Shared fixture: the app's built-in demo data (`?fixtures=1`, a recorded mainnet snapshot from 23 Oct 2026 with sample voters). Locale en-US, timezone UTC, service workers blocked.
- Viewports: desktop 1440×900 at 1x, phone 390×844 at 2x (mobile, touch). Light and dark from `prefers-color-scheme`. Full-page captures, so the phone's fixed tab bar shows over content partway down.
- `pairs/` puts before (left) and after (right) side by side at 700 px each. `before/` and `after/` hold the full-resolution captures.

What it shows: the move onto the dashhq shell and the page redesign. The "before" column is main without the redesign (blue meters and buttons there are main's own). Pages: home, a proposal, masternode polls, one poll, create a proposal (signed out), name contests.

| File | sha256 (first 16), before | sha256 (first 16), after |
|---|---|---|
| `create-desktop-dark.png` | bb475a712b18825b | c75b51b41f5ec93f |
| `create-desktop-light.png` | 120349162f67d72e | ff1a326f3fae745e |
| `create-phone-dark.png` | 1e05fa620290e9cb | 1544bd38684f9ec6 |
| `create-phone-light.png` | a1424f4d9381d0e7 | 263115d1646eef7f |
| `home-desktop-dark.png` | 5d4f29e0e5f8a428 | cccccd97043b1365 |
| `home-desktop-light.png` | f29e52228497870e | 75f079106cdf9e7f |
| `home-phone-dark.png` | 0314801aae540c56 | 40637ae6a58eb165 |
| `home-phone-light.png` | 794565f8ace633c5 | 7c24778e1004cb82 |
| `names-desktop-dark.png` | aa03c53e039f88c5 | d7a806144e186b10 |
| `names-desktop-light.png` | 2bdefc48246e0455 | 197cbe26e55cbef0 |
| `names-phone-dark.png` | 6e9386953a46601a | b4bfc3a0a7d6669e |
| `names-phone-light.png` | d996b206cb8b958e | 7fd7846d594b82ba |
| `poll-desktop-dark.png` | fd2de60cd185d458 | 3c4e57b4f82e87f8 |
| `poll-desktop-light.png` | 4a88444440ea776f | 820a3fe89366c93c |
| `poll-phone-dark.png` | b835423a61a1aba7 | 9b632bad59583e55 |
| `poll-phone-light.png` | b9aec50bdcb98a1a | d6ee5f7250b1c632 |
| `polls-desktop-dark.png` | 9b9ed6457688bd74 | 2c955c76e1400817 |
| `polls-desktop-light.png` | ab3e48e14fa0d750 | 15762739a5810b49 |
| `polls-phone-dark.png` | b146898c4223b8dd | 1311bbf1fb792f0e |
| `polls-phone-light.png` | f343ae8b347b587c | 934a257cad3c7df2 |
| `proposal-desktop-dark.png` | 6e98d1dfb64761bb | 6e808da8269713e2 |
| `proposal-desktop-light.png` | f6b9a21537f1c827 | 99e2b2adfbc55864 |
| `proposal-phone-dark.png` | 9462340348913900 | 27190e15ebfa0e3e |
| `proposal-phone-light.png` | c5bdd71884ad542e | 58e023504d0c18cd |
