# Update shortcut

PastaPastaPasta/dashwallet-desktop, branch `fix/visible-update-signal`.
Before: `47d7e784f561cf67e1ac6c7cb93ebd96c3155220`. After: `4e94a43cfb7f99824b0ab87df50f313c3436b2bb`.

Both revisions built separately with `scripts/e2e-docker.sh` (Chromium, Playwright 1.65.2 noble). Fixture `funded`, `updates=available&update=1.2.3`, 1000 × 620 CSS px at 2x, English, light and dark. The fixture checks for the update in About and simulates installing it. No live feed or wallet.

- `found.png` and `installed.png`: Home after the check and after installation, respectively. Light above dark. Left to right: base expanded, base collapsed, head expanded, head collapsed, head collapsed with pointer over the new control. The status bar's “Up to date” refers to wallet sync.
- `*-controls.png`: Updates card at the two phases in each theme. Top: base after opening Settings and scrolling to the card. Bottom: head after pressing Enter on the new shortcut. The focus outline marks keyboard focus, not a change to the installer.

All images are unscaled crops joined at their original pixel density.
