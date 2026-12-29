# DashPay Desktop [#3172](https://github.com/dashpay/dashpay-desktop/pull/3172)

Chromium, fixture backend, scale 1. Each pair shows the same snapshot read after Home has received a live no-identity result. The sync event supplies startupIncomplete with startup noIdentity, followed by a history refresh with unchanged rows.

- Before uses 2a2b2d08b3c45efee7af148133d0a145bbc0ed51
- After uses eda665744ae0c593478681b191333ca016025898
- Window uses dashpay-waiting-for-sync at 1150 × 1160 in English, filters 70% complete and displayed progress 90%.
- Phone uses funded at 390 × 844 in German with the compact iOS layout and a caught-up wallet.

The window header moved up by 48 pixels on the base when the snapshot arrived, and by zero pixels on the head. The phone row kept its height on both revisions. Its title now stays visible while the open button is disabled.
