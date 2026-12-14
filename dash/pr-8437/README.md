# dashpay/dash#8437 capture notes

- Regtest, fresh datadir per build, created by the same scripts: wallets `gui` and `console`, v24 activated, and a two-share registration prepared by `console` with `protx shared_register_prepare` (share 1 = 400 tDASH, console; share 2 = 600 tDASH, gui). The after run then mines past DIP3 enforcement (height 511) so the registration can be broadcast.
- Before: dash-qt built at develop `3d013cf7cc5`, the PR's base. Masternodes → Shared Masternode… → Paste From Clipboard with the prepared hex, then with the console's `protx shared_sign` output.
- After: dash-qt built at the PR head `009a713f92f`. Same entry point. Steps: paste the hex → Approve → Copy Approval (fed to `protx shared_combine` on the console) → paste the console's `shared_sign` output → Sign Funding → console `signrawtransactionwithwallet` → paste back → Broadcast → mine one block.
- The GUI's combined hex was byte-identical to the console's `protx shared_combine` result. The registration was mined at height 512 and appears in `protx list` and the Masternodes tab.
- `after/flow.mp4` records the whole after run.
