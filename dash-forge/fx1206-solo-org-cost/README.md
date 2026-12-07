# Dash Forge: 1-of-1 organization settings cost (fix/solo-org-settings-cost)

Dialog: repo Settings → Edit the repo details, for a repository a 1-of-1 organization ("Rewalk 1206") owns.

- `before/solo-before-*.png`: exact base 754ad575 `ConfirmDialog`, rendered with the props base's `RepoDocForm` passes for a 1-of-1 organization (`org.cost(1)` = the co-signer request cost, `request`).
- `before/live-testnet-a-35.png`: the same dialog live on testnet-forge.dashhq.org at 239c9d33 (2026-12-06 re-walk). The member actually paid 0; the organization paid 0.0000672 tDASH.
- `after/solo-*.png`: PR head 70b227d7 `ConfirmDialog` with `orgChangeCost(true, 1, previewRepoEdit({description}))`: the organization's part, "You pay nothing."
- `after/two-*.png`: PR head, a 2-of-2 organization (`orgChangeCost(false, …)`): unchanged, the member pays its request.

Renders: components mounted in jsdom (vitest), markup saved and styled with the dev server's compiled Tailwind CSS, captured in headless Chromium at 1280×800 and 390×844, deviceScaleFactor 2, light and dark (`class="dark"`).
