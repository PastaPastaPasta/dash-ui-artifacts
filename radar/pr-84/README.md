# radar#84: version 2 asset unlock transaction page

Claim: the transaction page of a version 2 asset unlock shows an error on the base and loads on the fix.

- Before: `fd6ed963ee4594209d72eff79d4fc5192966a4bf` (base, `main`)
- After: `ba44e6004ed94baa37e1621f9e05c6970f1b9011` (the fix; the PR head `cc19cdcbba3eda58c1eb00218b2ac6afecab7829` adds only a unit test on top of it)
- Each revision built with `pnpm --filter @radar/web build` and served with `vite preview`, reading live testnet data
- Page: `/tx/58bac20f31512a352f323688ff13f8ea550561cd1a308efff78d3e48067c6c1a?network=testnet` (testnet block 1,598,457, withdrawal index 6805)
- Headless Chromium, UTC, en-US, device scale 2. Desktop 1280x2000, mobile 390x2900
- Not held constant: the chain tip and the "ago" stamps, which follow the time of capture

| | Before | After |
|---|---|---|
| Desktop, light | `comparison/before/desktop-light.png` | `comparison/after/desktop-light.png` |
| Desktop, dark | `comparison/before/desktop-dark.png` | `comparison/after/desktop-dark.png` |
| Mobile, light | `comparison/before/mobile-light.png` | `comparison/after/mobile-light.png` |

SHA-256:

```
4a9893874fedb4450bc9c4ac2b0a19cdcb483ef5f17468369946fd460201b510  comparison/after/desktop-dark.png
653baf9bfcd0d436aebf9c8dbfdb5bfafb25776f628b2b54a75e69444869f627  comparison/after/desktop-light.png
52d1ccb89ad189953f541eada70184c066a0e6abff4175ebe2d5260cbb74d086  comparison/after/mobile-light.png
55557b29877fc65d5a72fbcb287f10cae1f76f73e17d0ba9d40411684c577d22  comparison/before/desktop-dark.png
ca7c1cb7f98a714b470546f1bf22f6682a9acef20c0c9dadca33354e1591ba97  comparison/before/desktop-light.png
32ef98efc5731f64fe166d46a368fef6e9244caa31a33cb412819c87d68f22e7  comparison/before/mobile-light.png
```
