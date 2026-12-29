# DashPay Desktop [#3172](https://github.com/dashpay/dashpay-desktop/pull/3172)

Chromium, fixture backend, scale 1. Each pair shows the same snapshot after Home has received a live result that found no identity. A sync event triggers another lookup and a history refresh with unchanged rows.

- Before uses 2a2b2d08b3c45efee7af148133d0a145bbc0ed51
- After uses ae3b1f8a1ab01088ade45c83b0cd1115322be3aa
- Window uses `dashpay-waiting-for-sync` at 1150 × 1160 in English, filters 70% complete and displayed progress 90%.
- Phone uses `funded` at 390 × 844 in German with the compact iOS layout and a caught-up wallet.
- Window and phone use `startupIncomplete` with `startup: noIdentity`. Reopened and lookup use the window setup with `startup: notRun`, as when a recent discovery result lets a reopened wallet skip startup.
- Lookup shows Join during the same recheck. The base had no Join button during the recheck, so the fixture opened the Join page directly. The head uses the Home button.

In the window example, History moved up by 48 pixels on the base when the snapshot arrived and by zero pixels on the head. The phone row kept its height on both revisions. Its title now stays visible and Join still opens the live lookup.
