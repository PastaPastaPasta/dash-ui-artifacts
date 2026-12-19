# yappr: latest launch date beside the earliest

- **Before:** `a4bdc7f114f582958cf7b3057e253c1ee2fcb769`, the launch UI commit that master carries
  (merged as `f1387a92`); nothing merged after it changes these two screens for a signed-out visitor.
- **After:** `66ede4f2` on `feat/launch-latest-date`, based on master `686d35f25f8026a98e94899dc3da4109843df10a`.
- **Fixture:** `next dev` in a headless Chromium at 1280x900 and 390x844 (2x), signed out, reading
  mainnet (anchor and social v22; posting closed, applications open 2026-12-22).
- Full-page captures. The fixed mobile navigation bar and the dev overlay are hidden.

| Path | Shows |
| --- | --- |
| `*/landing-*` | the landing page's launch panel |
| `*/feed-*` | the banner on every other page |
