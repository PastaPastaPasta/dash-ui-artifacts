# DashHQ Radar: watchlist controls

Source: PastaPastaPasta/dash-nodes. Exact base `5016c29859374114f3c96d0c3623766e4607a9a9`, full PR head `c080290e3e1520c08af986acc0542007f4d9714a`. Both use the same intercepted API fixtures and isolated Chromium contexts. Screenshots are at 2×, cropped from a 1440 × 920 light desktop and a 390 × 920 dark phone. The recording uses 1× mobile frames.

The fixture starts at Unix time 1797059180, with Core tip 2587366 and Platform epoch 87. Ten synthetic nodes use 192.0.2.1:9999 through 192.0.2.10:9999; each ProTx hash is its two-digit decimal index (01–10) repeated 32 times. Node 04 is a regular masternode. All balances, versions, rewards and activity are simulated.

- The masternode list, Platform table and detail page for 01 start with 01 and 04 watched. Compare the unlabeled stars with Watch and Watching.
- My nodes shows all ten, with no per-row removal controls on the new dashboard. Edit list selects 01 and 03. The Add nodes dialog shows the remaining eight after a simulated minute. The empty view has no saved IDs.
- The recording shows the list changing from ten nodes to eight after explicit removal. No edit dialog existed on the base.

![Removing two watched nodes](edit.gif)

| View | Before — 5016c29 | After — c080290 |
| --- | --- | --- |
| My nodes · desktop | ![My nodes · desktop before](before-light-dashboard.png) | ![My nodes · desktop after](after-light-dashboard.png) |
| My nodes · mobile | ![My nodes · mobile before](before-dark-dashboard.png) | ![My nodes · mobile after](after-dark-dashboard.png) |
| Masternodes · desktop | ![Masternodes · desktop before](before-light-browse.png) | ![Masternodes · desktop after](after-light-browse.png) |
| Masternodes · mobile | ![Masternodes · mobile before](before-dark-browse.png) | ![Masternodes · mobile after](after-dark-browse.png) |
| Platform · desktop | ![Platform · desktop before](before-light-platform.png) | ![Platform · desktop after](after-light-platform.png) |
| Platform · mobile | ![Platform · mobile before](before-dark-platform.png) | ![Platform · mobile after](after-dark-platform.png) |
| Node detail · desktop | ![Node detail · desktop before](before-light-node.png) | ![Node detail · desktop after](after-light-node.png) |
| Node detail · mobile | ![Node detail · mobile before](before-dark-node.png) | ![Node detail · mobile after](after-dark-node.png) |
| Add nodes · desktop | ![Add nodes · desktop before](before-light-add.png) | ![Add nodes · desktop after](after-light-add.png) |
| Add nodes · mobile | ![Add nodes · mobile before](before-dark-add.png) | ![Add nodes · mobile after](after-dark-add.png) |
| Empty list · desktop | ![Empty list · desktop before](before-light-empty.png) | ![Empty list · desktop after](after-light-empty.png) |
| Empty list · mobile | ![Empty list · mobile before](before-dark-empty.png) | ![Empty list · mobile after](after-dark-empty.png) |
| Edit list · desktop | New dialog | ![Edit list · desktop after](after-light-edit.png) |
| Edit list · mobile | New dialog | ![Edit list · mobile after](after-dark-edit.png) |
