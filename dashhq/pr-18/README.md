# dashhq#18: drop the classic explorer from the Radar Explorer card

- After (full PR head): `e9562e884a0b3597cd80857afb709ad9686170d1`
- Before (exact base, `main`): `6bc31dad94a7e41116cc8704acc1ae1e717786e3`

Both revisions were served locally from their own checkouts and captured in headless Chromium 1255.

| Setting | Values |
|---|---|
| Color scheme | `prefers-color-scheme` light or dark |
| Desktop | 1440×900 at 1x |
| Phone | 390×844 at 3x, mobile emulation |

Requests to every other origin were blocked during capture. That is why the home page shows "Mainnet observations unavailable"; it is not part of this change.

## Files

- **`after/directory-*`** and **`after/directory-card-*`**: the `/directory/` Explore section and the Radar Explorer card. The sentence "The previous explorer stays until 18 December 2026." and the "Previous explorer" link are gone.
- **`after/home-*`**: the home map, with the Radar Explorer node in the Network tier. #19's MNOwatch node is still there.
  - The map node's tooltip changed only in its text. Captured value: "Blocks, masternodes, identities, names, contracts and tokens in one explorer. pasta · Mainnet · Testnet. View directory entry."
- **`before/*`**: the same views on the base revision, light theme, desktop.
