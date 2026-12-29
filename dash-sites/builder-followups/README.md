# dash-sites: the publishing dialog closed during a publish

- Before: ae93c4c1d7ca6be94adcee8e96bf10bca6791ccc (main). After: 1d46ead508938352a60156df43a0efa52bf15401.
- The mainnet build of the builder over an in-memory Platform (`e2e/publish-dialog.mjs`), Journal template, name sample42.dash. Nothing was published.
- Desktop is 1280x800 and phone 390x844, both at 2x, in light and dark.
- `publishing`: closed after the first of two parts was stored. `stopped`: the second part failed. `published`: published again, closed before it went live.
- `edited` (after only): the theme changed once the publish was live.
