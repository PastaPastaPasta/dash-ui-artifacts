# Yappr — DPNS root fallback for profiles without a display name

## Provenance

- **Before (exact base `master`)**: `c894cc500a47fb259e2d87b5bb6ce15455daf626`
- **After (PR head `fix/dpns-profile-name`)**: `0512034ec1ebf94d57c83f1bcc18c9adaddee99d`
- **Build**: `npm run build:mainnet` served with cross-origin isolation headers in isolated Chromium contexts.
- **Public on-chain identities inspected**:
  - `2N1g9fo9uJ7YLhtLgxrFFon1AkfoEZsgBX278Ykagtp2` (`@asd8oct.dash`): DashPay profile document with avatar fields only and no `displayName` set.
  - `8PMQBoNccnTixptZrauy72vD2BhdMEPtRGqvoSrU4dDK` (`@dash-wallet-2.dash`): DashPay profile document with `displayName: "Dash Wallet Test"`.

## Evidence matrix

| Surface | Before (`c894cc50`) | After (`0512034e`) | Visible delta |
| --- | --- | --- | --- |
| Unnamed profile — desktop dark (`1280×900`) | `comparison/before/profile-no-display-name-desktop-dark.png` | `comparison/after/profile-no-display-name-desktop-dark.png` | Header and profile heading change from `2N1g9fo9...` to `asd8oct` |
| Unnamed profile — desktop light (`1280×900`) | `comparison/before/profile-no-display-name-desktop-light.png` | `comparison/after/profile-no-display-name-desktop-light.png` | Header and profile heading change from `2N1g9fo9...` to `asd8oct` |
| Unnamed profile — mobile dark (`390×844`) | `comparison/before/profile-no-display-name-mobile-dark.png` | `comparison/after/profile-no-display-name-mobile-dark.png` | Header and profile heading change from `2N1g9fo9...` to `asd8oct` |
| Named profile — desktop dark (`1280×900`) | `comparison/before/profile-with-display-name-desktop-dark.png` | `comparison/after/profile-with-display-name-desktop-dark.png` | Unchanged (`Dash Wallet Test`) |
