# Settings, keys and storage

These Chromium captures use real Dash Forge components from base `0caaecfd1387e234ca0c0cd62d1d66ddd429a9de` and head `d55c2506af41ab5e91d937e56845c46225642f90`. Each revision used its own compiled CSS. Each PNG contains light and dark themes at 2× pixel density. Layout changes have matched before and after columns. Text replacements show the new wording.

The captures show component excerpts with synthetic identity, balance, storage, and connection results. The rename fixture opens the saved profile “photos”, changes its name to “archive”, and preserves its failed result. Input fields for secrets and recovery phrases are empty in the captures. Regression tests exercise phrase entry and error recovery. No live wallet, bucket, or Platform write was used.

Viewport widths are CSS pixels. Desktop excerpts are cropped around the component. Phone connection results show the first 500 CSS pixels of the scroll area. At 360 px the bottom of the final row extends below the crop. The fixture checks every result label and detail for horizontal overflow.

| Surface | Captures |
| --- | --- |
| Account navigation for a pasted key | [390 px](account-390.png) · [1280 px](account-1280.png) |
| Unlock in Settings → Sync | [390 px](unlock-390.png) · [1280 px](unlock-1280.png) |
| Move sync to a new key and preview the charge | [390 px](move-390.png) · [1280 px](move-1280.png) |
| Disconnect a wallet-granted key on mainnet | [390 px](revoke-390.png) · [1280 px](revoke-1280.png) |
| Wallet disconnect guidance in key settings | [390 px](wallet-actions-390.png) · [1280 px](wallet-actions-1280.png) |
| Storage connection results with a failed public read | [360 px](rows-360.png) · [390 px](rows-390.png) · [1280 px](rows-1280.png) |
| Save a renamed profile after an earlier failed check | [390 px](rename-390.png) · [1280 px](rename-1280.png) |
| R2 credentials with sync on and bucket CORS guidance | [390 px](r2-390.png) |
| Other S3 credentials with sync off and default profile name | [390 px](garage-390.png) |
| Gateway preference with sync on | [390 px](gateways-390.png) |
| Remove a synced storage profile | [390 px](remove-390.png) |
| Phone storage setup guidance | [390 px](banner-390.png) |
| Repository storage when signed out | [390 px](repo-390.png) |
| Configured repository storage | [390 px](repo-configured-390.png) |
| Wallet, rotated sync, and separate encryption keys | [390 px](encryption-390.png) |
| Key role and bulk disable warning | [390 px](devices-390.png) |
| Confirm disabling other Platform keys | [390 px](bulk-390.png) |
| Forget a wallet-granted key | [390 px](forget-390.png) |
