# govhub redesign: the bar's own links keep the sign-in; "Signing in…" reads as text on phones

**https://new-gov.dashhq.org**, the redesign preview, built from #115's head `161da94815b45a943e5b1880e38e65ca29e20c95`. The stack is #85 `00f320c`, then #114 `d8cb55a`, then #115. The live bundle is `index-THzreSja.js`.

The run uses testnet from the URL, signed in as the testnet QA identity `syncmove7q2x.dash`. Its HIGH key was pasted into the sign-in sheet's password field and appears in no capture. Playwright (Chromium) ran locally, so the key never left the machine.

For each viewport (1440×900 and 390×844, 2x, light and dark):

1. `1-signed-in-*`: signed in, on `/polls`.
2. `2-after-product-name-*`: after clicking the bar's **Governance** product name. The URL is `/`, the same page was kept (a marker set on `window` survived, so the page did not reload), and the avatar and name are still in the header.
3. `3-after-network-settings-*`: after opening the network menu and clicking **Network settings**. The URL is `/settings#network`, it is the same page, and the avatar and name are still there.
4. `4-signing-in-*`: just after a browser reload, while the kept sign-in is being restored. The button reads **Signing in…** as text, on phones too.
5. `5-new-tab-*`: after closing the only tab and opening a new one. The header shows **Sign in**.

On phones the bar shows the avatar only; that is the redesign's layout at ≤600 px. `2m-*` and `3m-*` open the account menu at steps 2 and 3, which names `syncmove7q2x.dash`.

| File | sha256 (first 16) |
|---|---|
| `1-signed-in-desktop-dark.png` | deda3c3408db42eb |
| `1-signed-in-desktop-light.png` | 9a984d2aaf791b37 |
| `1-signed-in-phone-dark.png` | 7bc0b924f772f6d3 |
| `1-signed-in-phone-light.png` | 0a60162fc5a18c27 |
| `2-after-product-name-desktop-dark.png` | 7b8a9f2069e71acf |
| `2-after-product-name-desktop-light.png` | 4316bd815364a57f |
| `2-after-product-name-phone-dark.png` | 4e25ae1c82d5afcd |
| `2-after-product-name-phone-light.png` | cff2a643857faa03 |
| `2m-after-product-name-menu-phone-dark.png` | ffdc94e1474cb63b |
| `2m-after-product-name-menu-phone-light.png` | b70b0958ddcfd55b |
| `3-after-network-settings-desktop-dark.png` | fbe26b88032d6159 |
| `3-after-network-settings-desktop-light.png` | d3b4bf50c77dd1b6 |
| `3-after-network-settings-phone-dark.png` | 4aca11123324d194 |
| `3-after-network-settings-phone-light.png` | efa709e01879400e |
| `3m-after-network-settings-menu-phone-dark.png` | 8efba282c237e30d |
| `3m-after-network-settings-menu-phone-light.png` | 85c61a5797daa2cf |
| `4-signing-in-desktop-dark.png` | 724deba3949f086e |
| `4-signing-in-desktop-light.png` | 12bab48c599e91ef |
| `4-signing-in-phone-dark.png` | 3f0f288c59dee56d |
| `4-signing-in-phone-light.png` | 798984415b4e231c |
| `5-new-tab-desktop-dark.png` | 36cf7ffb7baf32eb |
| `5-new-tab-desktop-light.png` | 52b31976063e32cf |
| `5-new-tab-phone-dark.png` | e1397308e4ab5a1f |
| `5-new-tab-phone-light.png` | 57ed960f396f3ef1 |
