# govhub PR #94: a poll page recovers when the open votes can't be read

Captured from `fix/poll-page-recovery` at `94f7ea12893ebcb16a19508dd2ac3e0b7ce70e7b`, served by `vite` dev, in demo-data mode
(`?fixtures=1`), headless Chromium. Desktop 1360x900; phone 390x844 at 2x. Each image is the poll page's Votes panel for the fixture
multiple choice poll `6Gne8CbK4x4cYz1nzpk7hpXS5PuCELMeURkeEfrJjbtj`.

A temporary hook, never committed, made the fixture source's read of the open votes fail until Retry, because Platform can't be made
to fail that read on demand.

- `scan-error-*`: the read failed. The panel says so, offers Retry, and keeps the tally on screen.
- `scan-retried-*`: after Retry. The close time is back.
