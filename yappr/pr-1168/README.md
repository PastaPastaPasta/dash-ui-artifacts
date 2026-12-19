# yappr PR 1168: launch panel and moderation teams flow

- **Before:** base `178f9069d5a419b5a8416ed67918cb5ba716eaf4`.
- **After:** PR head `ca153229635f03e87661c99c871189ce8b79871d`.
- **Fixture:** `next dev` in a headless Chromium at 1280x900 and 390x844 (2x), signed out.
  `before/` and `after/` read mainnet with only the App Connect anchor and social v22
  configured (posting closed, applications open 2026-12-22). `after-seated/` reads the
  testnet release set, whose social team is seated.
- Full-page captures. The fixed mobile navigation bar and the dev overlay are hidden so
  they do not cover content.

| Path | Shows |
| --- | --- |
| `before/landing-*`, `after/landing-*` | the landing page while posting is closed |
| `before/teams-*`, `after/teams-*` | the moderation teams page before applications open |
| `after-seated/landing-*` | the landing page once a team is seated (counts and posts, as before) |
| `after-seated/teams-*` | the moderation teams page with a seated team and its card |
