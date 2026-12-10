# Merge, commit and release panel evidence

The before images come from merge base `0caaecfd1387e234ca0c0cd62d1d66ddd429a9de`. The after images come from `c18d1a10675d8e8eb266f43f46a6936aa46e51e7` in PastaPastaPasta/dash-forge.

Each revision mounted its own React components or rendered the relevant JSX excerpts with matching fixtures, using Tailwind CSS built from that revision. The PR, storage and message sheets group individual states for comparison. Section labels identify the fixture. The desktop sheet includes the phone handoff as an isolated component state. Chrome used 2× device scale at 390 px and 1280 px. Narrow scrollable pin commands are scrolled to the end to show the active network.

* **Release** shows the public v1 editor for title “One” and notes “First notes”. The earlier view used placeholders. The revised view loads editable values.
* **Pull requests** shows source checkout and fetch, recording an existing merge, merging from the CLI on a phone, and pushing to a fork on testnet.
* **Storage** shows testnet repository and IPFS follow commands and two recovery states for making carol/ledger public.
* **Messages** shows branch rules, merge and branch failures, suggestions, private updates, commit history, encryption help, CORS settings, sign-in, step details, a toast, and an incomplete release-note body.

The Vitest tests cover writes, refusal before the first Platform chunk, successful clearing of release fields, and metadata preservation. All fixtures are synthetic.

## 390 px, light

| Surface | Before | After |
|---|---|---|
| Release | [View](before/release-390-light.png) | [View](after/release-390-light.png) |
| Pull requests | [View](before/pull-390-light.png) | [View](after/pull-390-light.png) |
| Storage | [View](before/storage-390-light.png) | [View](after/storage-390-light.png) |
| Messages | [View](before/messages-390-light.png) | [View](after/messages-390-light.png) |

## 390 px, dark

| Surface | Before | After |
|---|---|---|
| Release | [View](before/release-390-dark.png) | [View](after/release-390-dark.png) |
| Pull requests | [View](before/pull-390-dark.png) | [View](after/pull-390-dark.png) |
| Storage | [View](before/storage-390-dark.png) | [View](after/storage-390-dark.png) |
| Messages | [View](before/messages-390-dark.png) | [View](after/messages-390-dark.png) |

## 1280 px, light

| Surface | Before | After |
|---|---|---|
| Release | [View](before/release-1280-light.png) | [View](after/release-1280-light.png) |
| Pull requests | [View](before/pull-1280-light.png) | [View](after/pull-1280-light.png) |
| Storage | [View](before/storage-1280-light.png) | [View](after/storage-1280-light.png) |
| Messages | [View](before/messages-1280-light.png) | [View](after/messages-1280-light.png) |

## 1280 px, dark

| Surface | Before | After |
|---|---|---|
| Release | [View](before/release-1280-dark.png) | [View](after/release-1280-dark.png) |
| Pull requests | [View](before/pull-1280-dark.png) | [View](after/pull-1280-dark.png) |
| Storage | [View](before/storage-1280-dark.png) | [View](after/storage-1280-dark.png) |
| Messages | [View](before/messages-1280-dark.png) | [View](after/messages-1280-dark.png) |
