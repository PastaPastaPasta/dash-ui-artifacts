# PiggyCards stock-only fix, desktop issue 1527

Before uses the exact PR base 4e8a9f4b7816c765332c7ffd71f2ecf57dd3128d. After uses the Part 1 head 78f6e5051682cebe513a71eebba876fab0881f2a.

The stock-only change keeps the merchant grid text-only while restoring in-stock denominations. The before run returns an empty product fixture for both merchants. The after run returns the fixture catalog and keeps the no-stock state for the empty Books merchant.
