# dash-sites: the publishing dialog closed during a publish

- Before: ae93c4c1d7ca6be94adcee8e96bf10bca6791ccc (main). After: cb7a1e17cf6f511de6cd9edc75ec8d0d554cd927; the later commit bb194c6a6f5606c8462261652686c7ccaa548ae0 changes only a browser test.
- The mainnet build of the builder over an in-memory Platform (`e2e/publish-dialog.mjs`), Journal template, name sample42.dash. Nothing was published.
- Desktop is 1280x800 and phone 390x844, both at 2x, in light and dark.
- `publishing`: closed after the first of two parts was stored. `stopped`: the second part failed. `published`: published again, closed before it went live.
