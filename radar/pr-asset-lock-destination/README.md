# Radar: follow a Core asset lock to the shielded pool

Chromium, production builds with live Dash testnet data, 2026-12-11 UTC. The same two records were used on both builds. Relative times, tip height, confirmations and source freshness can change between captures.

- Before: `PastaPastaPasta/radar` at `c038cdc743b3f93f80caee4342d4c7169c8bcc79`.
- After: `PastaPastaPasta/radar` at `ef96496ab0d707e0ea13a2ed0d6d05f3ffcc138a`.
- Core transaction: `447f709d2332f8d6910d6ef0a4d493cc0c3b46fa2ce36d708898a6c610d45660`, credit output 0.
- Platform transition: `0130d371e37c34d27bb098a743841c6b8f9f444ca6db0682167c39065417ce6b`, block 792497.

Core previously included change in the headline and described a top-up. The new view shows the lock, fee and net shielded deposit. Platform shows the same deposit in tDASH instead of an unexplained credit count. Desktop: 1220 × 960, light. Phone: 390 × 920, dark, scrolled to the corresponding details.

| View | Before — exact base | After — PR head |
| --- | --- | --- |
| Core | ![Old Core](before/desktop-core.png) | ![New Core](after/desktop-core.png) |
| Platform | ![Old Platform](before/desktop-platform.png) | ![New Platform](after/desktop-platform.png) |
| Core, phone | ![Old Core on phone](before/phone-core.png) | ![New Core on phone](after/phone-core.png) |
| Platform, phone | ![Old Platform on phone](before/phone-platform.png) | ![New Platform on phone](after/phone-platform.png) |

![Follow the transition, then the funding proof back to Core](roundtrip.gif)
