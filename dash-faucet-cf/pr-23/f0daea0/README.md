# dash-faucet-cf PR #23 — /invitations unfunded notice

- Source: PastaPastaPasta/dash-faucet-cf, PR head `f0daea0b3dc3ed9d65f3de4e431a6ccedef0bbfc`, `public/` exported with `git archive` at that SHA.
- Fixture: `/api/status` mocked with `fixture-status.json`. It has 0 ready, 0 preparing, a balance of 0.00783632 DASH and `invitationsUnfunded: true`, which is the paused state. The page assets are served from the export, and every external request is blocked.
- Capture: `capture.mjs` (Playwright and Chromium). Desktop is 1440×1000 at 1x; phone is 390×844 at 2x with touch enabled. Each is taken with `prefers-color-scheme` light and dark.
- What they show: the "Get invitation" button is hidden, and in its place is a neutral notice (grey `--dh-line-2` border on the surface colour, not the blue info tone). No visible text contains "fix".
- Pre-existing, not from this PR: on phone, the start of the footer sources line is clipped ("…vitation size").
- `poll-check.mjs`: confirms a paused page stays paused when a status read fails (invitationError), un-pauses on the next funded poll, and stops polling once resumed.
