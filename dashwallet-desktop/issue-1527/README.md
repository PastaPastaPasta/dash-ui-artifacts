# PiggyCards catalog, desktop issue 1527

Before uses the PR merge base at b6d447fa301bfa1aa1ea3573bf664673c71f2f1d. After uses the feature head at d34034b2f68cb349aedcdd36daa002625a5e27d9.

Both builds run Chromium at 1280 × 820 with the funded mainnet fixture, a fixture-only account and the same merchant names. The before capture supplies an empty product result to show the reported rc.4 state. The after fixture returns three denominations for Fixture Groceries and an empty catalog for Fixture Books.

- stock-light and stock-dark show the grocery merchant selected.
- no-stock-light and no-stock-dark show the book merchant selected.
