# DashPay Desktop username transfer, issue 2660

The fixture app was built at each of these revisions.

- Before on main at `166cacb0094fab2883899ec202213a2e9e6cd8ea`
- After on the feature branch at `861e083030e688650568bced4a5339ce0bea2257`

The screenshots show the transfer sheet in My profile, in light and dark themes. Chromium ran in the pinned Playwright 1.65.2 Noble image. The desktop viewport was 1280 × 820 and the compact viewport was 390 × 844. The desktop recording crops the transfer sheet area from a 1000 × 760 window.

Both revisions use the same synthetic dashpay-two-wallets fixture. Alice has one username. Savings holds the Bob fixture identity and a second identity at index 1 with no username.

- picker shows the available recipient options.
- missing shows a failed manual search for a nonexistent username.
- checking shows a wallet choice while the identity lookup is pending.
- review shows the verified destination and the last-username warning.
- unverified shows the refusal when Platform cannot verify the picked identity.

The last three states are new. The recording stops at review. No live transfer was made.
