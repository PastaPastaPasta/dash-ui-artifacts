# Settings sync in a reloaded browser

Dash Forge PR [#967](https://github.com/PastaPastaPasta/dash-forge/pull/967), revision 76d7fd66ffa94a46679ed2a94f74570fb66b86ed, following review of d55c2506af41ab5e91d937e56845c46225642f90. This gallery supersedes the earlier captures of storage credential help, gateway preferences and profile removal.

Each capture shows the R2 secret access key field, the gateway controls and the open “Remove photos?” dialog. The fixtures mount the real components with a synthetic profile, an empty secret field and no network writes. Chromium renders these excerpts with the app stylesheet at 2× scale. Desktop images crop to the excerpt column in a 1280 px viewport.

| Sync state | 390 px light | 390 px dark | 1280 px light | 1280 px dark |
| --- | --- | --- | --- | --- |
| Locked after a previous sync | [Open](on-390-light.png) | [Open](on-390-dark.png) | [Open](on-1280-light.png) | [Open](on-1280-dark.png) |
| Initial key lookup pending | [Open](unknown-390-light.png) | [Open](unknown-390-dark.png) | [Open](unknown-1280-light.png) | [Open](unknown-1280-dark.png) |
| Network without settings sync | [Open](unavailable-390-light.png) | [Open](unavailable-390-dark.png) | [Open](unavailable-1280-light.png) | [Open](unavailable-1280-dark.png) |

The pending and previously synced fixtures both reserve 40 CSS pixels for each hint at the two viewport sizes tested. Chromium’s accessibility tree exposes the displayed help for both inputs.
