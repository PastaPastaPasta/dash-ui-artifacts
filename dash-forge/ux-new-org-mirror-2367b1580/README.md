# Organization creation, new repos and mirror setup

These component captures compare Dash Forge base `0caaecfd1387e234ca0c0cd62d1d66ddd429a9de` with head `2367b1580b8a066e532057eec5c29ffa3a3bd6f8`. Each revision was extracted independently, mounted in jsdom and rendered in Chrome with its own compiled Tailwind stylesheet. Each PNG pairs light and dark mode at 2× device scale. The sections are separate UI states, cropped to their component columns.

The synthetic testnet fixtures use Anvil Guild with one signer, a new repo named `anvil`, a two-signer external organization named Acme, a visitor viewing Grow Final 1130, and a GitHub Action waiting for its runner key. The discard dialog shows a synthetic deposit address. The phrase inputs are empty. Network reads, owner-chip data and signer state are fixtures. No funds or broadcasts were used.

| Surface | Before, 390 px | After, 390 px | Before, 1280 px | After, 1280 px |
|---|---|---|---|---|
| Organization form, interrupted draft and discard confirmation | [Open](before/390/setup.png) | [Open](after/390/setup.png) | [Open](before/1280/setup.png) | [Open](after/1280/setup.png) |
| Private choice, creator fee and public confirmation | [Open](before/390/repo.png) | [Open](after/390/repo.png) | [Open](before/1280/repo.png) | [Open](after/1280/repo.png) |
| Signed-out repo creation, visitor profile and signer list | [Open](before/390/access.png) | [Open](after/390/access.png) | [Open](before/1280/access.png) | [Open](after/1280/access.png) |
| Recovery phrase, wallet passphrase and backup | [Open](before/390/words.png) | [Open](after/390/words.png) | [Open](before/1280/words.png) | [Open](after/1280/words.png) |
| Wallet requirement, runner key step and mirror link | [Open](before/390/mirror.png) | [Open](after/390/mirror.png) | [Open](before/1280/mirror.png) | [Open](after/1280/mirror.png) |

Tests cover the behavior behind these images. An interrupted creation restores the form after confirmed discard, a late deposit cannot revive a discarded journal, and a saved asset lock prevents discard. Link assertions check the actual query-form mirror destinations. The existing “Not now” path still saves progress.
