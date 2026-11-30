# govhub PR #94: a poll page recovers when the open votes can't be read

Captured from `fix/poll-page-recovery` at `664e1db29449dd98485f8510e8ba652dabb65671`, served by `vite` dev, in demo-data mode
(`?fixtures=1`), headless Chromium. Desktop 1360x900; phone 390x844 at 2x. Each image is the poll page's Votes panel for the fixture
multiple choice poll `6Gne8CbK4x4cYz1nzpk7hpXS5PuCELMeURkeEfrJjbtj`.

A temporary hook, never committed, made the fixture source's read of the open votes fail (or hang) on demand, because Platform can't
be made to fail that read on demand.

- `scan-error-*`: the read failed. The panel says so, offers Retry, and keeps the tally on screen.
- `scan-rereading-*`: while Retry reads. A "Reading when voting closes…" line, the tally kept, no choice offered.
- `scan-retried-*`: after a Retry that succeeds (the page was made to fail again first). The close time is back and no error shows.

The capture is signed out, so "Add a choice" never shows and the error omits "so no choice can be added for now".
