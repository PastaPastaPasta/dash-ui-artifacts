# DAPI console: SDK 5.1.0 for Platform protocol 15

- Before: PastaPastaPasta/dapi-explorer `77776bee63d09a9abcd14766914de5a323dc7252` (origin/main, @dashevo/* 5.0.3)
- After: PR head `c6c2560e3446ba5aad273e41fd7faf9e94e678c8` (@dashevo/* 5.1.0)
- Method: `npm ci && npm run build && vite preview` for each revision; system Chrome headless via Playwright, 1400x1000. On each network, the Platform tab: identity lookup, DPNS contract GWRSAVFMjXx8HpQFaNJMqBV7MBgMK4br5UESsB4S31Ec lookup, epochs, then node diagnostics (all details opened). Wait 20 s + 8 s per page.
- Captured 2026-12-17 ~15:38 UTC against live mainnet and testnet (both report Protocol v15).
- `*-contract.png`: the Data contract card. `*-platform.png`: full Platform tab. `logs-*.txt`: card text dump per run.
