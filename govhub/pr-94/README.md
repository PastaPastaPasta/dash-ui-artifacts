# govhub PR #94: a poll page recovers when the open votes can't be read

Captured from `fix/poll-page-recovery` at `1cf1c59becedd5d416f3a638352490e36b4223b3`, served by `vite` dev, in demo-data mode
(`?fixtures=1`), headless Chromium. Desktop 1360x900; phone 390x844 at 2x. Each image is the poll page's Votes panel for the fixture
multiple choice poll `6Gne8CbK4x4cYz1nzpk7hpXS5PuCELMeURkeEfrJjbtj`.

A temporary hook, never committed, made the fixture source's read of the open votes fail (or hang) on demand, because Platform can't
be made to fail that read on demand.

- `scan-error-*`: the read failed. The panel says so, offers Retry, and keeps the tally on screen.
- `scan-rereading-*`: while Retry reads. A "Reading when voting closes…" line, the tally kept, no choice offered.
- `scan-retried-*`: after Retry. The close time is back.
