# Activity after a payment arrives during lock

The `funded` renderer fixture receives 1.50 tDASH during lock. After unlock, each capture waits for that transaction's row in Activity. The base shows an unread notification badge. The candidate shows the same payment in Activity with the bell badge clear.

- Base `f62cf07261484eb5a590034fba730df3b4fe2711`
- Candidate `e8240d5a28e130bf58ad9e0ea0ea0c4f629fb679`
- Chromium in the pinned Playwright 1.65.2 Noble image, English, 1280 × 820, light and dark.
- Fixture data only.

The native `dw-app` regression test checks the IPC event payloads during lock and after unlock.
