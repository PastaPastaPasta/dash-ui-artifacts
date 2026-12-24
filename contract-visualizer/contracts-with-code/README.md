# contract-visualizer: contracts with code

- Before: `dashpay/contract-visualizer` main at `2e94dd2033624f2d43bad897dbb14650c13ba469`
- After: branch `feat/smart-contracts` at `a76b44b6097404a70d098e874498f115489f1c75`
- Fixture: the package `cargo dash-contract build` writes for `packages/dash-contract-example` of dashpay/platform (branch `feat/dashvm`, `7196babffe`), opened by the link to its `contract.json` in both.
- `after/compare.png` compares it with a copy whose manifest was changed by hand: one method removed, one limited to users, the predicate narrowed, a capability and a notice added, and a made-up hash for one module.
- Production builds, headless Chrome, 1600x1000 (phone: 390x844).
