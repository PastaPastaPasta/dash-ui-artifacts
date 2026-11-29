# Visual failures on main

Main revision `e9013a83e23449213c9dae3f189402764a35ca85`.

Pinned Chromium reported **312 passed, 204 failed** in 4.2 minutes. All
failed on screenshot comparisons. Each state listed below failed in light
and dark. Five states had both a Marketplace sidebar diff and a content diff.

The shortened IDs and Dash amounts were already covered by #1183 and #1478.
#1478 also captured the #1366 duration controls. #1468 refreshed the direct
Home shortcut coverage, and #1518 refreshed the low-balance App Connect
reference. The App Connect failures shown here come from the Marketplace
sidebar visible behind the sheets.

## Marketplace sidebar (#1470) (154)

- `activity-contacts` (light and dark)
- `add-contact` (light and dark)
- `add-contact-my-qr` (light and dark)
- `avatars-activity` (light and dark)
- `avatars-bell` (light and dark)
- `avatars-contacts` (light and dark)
- `avatars-home` (light and dark)
- `avatars-notifications` (light and dark)
- `bell` (light and dark)
- `connect-denied-typed` (light and dark)
- `connect-done` (light and dark)
- `connect-entry-empty` (light and dark)
- `connect-entry-error` (light and dark)
- `connect-entry-pasted` (light and dark)
- `connect-expiry-custom` (light and dark)
- `connect-expiry-error` (light and dark)
- `connect-failed` (light and dark)
- `connect-not-confirmed` (light and dark)
- `connect-quote-retry` (light and dark)
- `connect-refused` (light and dark)
- `connect-send-failed` (light and dark)
- `connect-sheet` (light and dark)
- `connect-sheet-end` (light and dark)
- `connect-sheet-end-mainnet` (light and dark)
- `connect-sheet-mainnet` (light and dark)
- `connected-apps-after` (light and dark)
- `connected-apps-confirm` (light and dark)
- `connected-apps-empty` (light and dark)
- `connected-apps-error` (light and dark)
- `connected-apps-list` (light and dark)
- `connected-apps-list-mainnet` (light and dark)
- `connected-apps-passphrase` (light and dark)
- `contacts` (light and dark)
- `dashpay-join-voting` (light and dark)
- `dashpay-join-voting-instant` (light and dark)
- `dashpay-join-voting-instant-failed` (light and dark)
- `dashpay-join-voting-instant-ok` (light and dark)
- `dashpay-join-voting-instant-short` (light and dark)
- `dashpay-registration-voting-instant` (light and dark)
- `dashpay-registration-voting-instant-failed` (light and dark)
- `dashpay-registration-welcome` (light and dark)
- `edit-profile-changed` (light and dark)
- `edit-profile-crop` (light and dark)
- `edit-profile-discard` (light and dark)
- `edit-profile-error` (light and dark)
- `edit-profile-form` (light and dark)
- `edit-profile-gravatar` (light and dark)
- `edit-profile-new-picture` (light and dark)
- `edit-profile-pictures-off` (light and dark)
- `edit-profile-url` (light and dark)
- `home-contacts` (light and dark)
- `identities-detail` (light and dark)
- `identities-found` (light and dark)
- `identities-list` (light and dark)
- `notifications` (light and dark)
- `pay-contact-form` (light and dark)
- `profile-contest-instant` (light and dark)
- `profile-contest-instant-failed` (light and dark)
- `profile-contest-instant-ok` (light and dark)
- `profile-contest-instant-short` (light and dark)
- `profile-contest-locked` (light and dark)
- `profile-contest-lost` (light and dark)
- `profile-contest-open` (light and dark)
- `profile-contest-won` (light and dark)
- `profile-contest-won-instant` (light and dark)
- `profile-credits-empty` (light and dark)
- `profile-credits-low` (light and dark)
- `profile-credits-unknown` (light and dark)
- `profile-extra-name-entry` (light and dark)
- `profile-no-username` (light and dark)
- `profile-registered` (light and dark)
- `profile-share` (light and dark)
- `profile-top-up-pending` (light and dark)
- `profile-top-up-stuck` (light and dark)
- `profile-top-up-unknown` (light and dark)
- `profile-withdraw-form` (light and dark)
- `wallet-switcher-open` (light and dark)

## Pay controls and confirmation countdown (#1476) (16)

- `avatars-pay` (light and dark) (also Marketplace)
- `pay` (light and dark)
- `pay-confirm-fiat` (light and dark)
- `pay-contact` (light and dark) (also Marketplace)
- `pay-contact-accept` (light and dark) (also Marketplace)
- `pay-fiat` (light and dark)
- `payConfirm` (light and dark)
- `payResult` (light and dark)

## Shielded funding readiness (#1462) (10)

- `dashpay-faq` (light and dark)
- `dashpay-join` (light and dark)
- `dashpay-join-shortfall` (light and dark)
- `dashpay-join-waiting` (light and dark)
- `dashpay-voting-info` (light and dark)

## Platform rows in Home History (#1469) (10)

- `held-exit-cancel-move-confirm` (light and dark)
- `held-exit-cancel-move-done` (light and dark)
- `held-exit-move-too-small-move-confirm` (light and dark)
- `held-exit-payout-cancel-move-confirm` (light and dark)
- `held-exit-send-move-confirm` (light and dark)

## Private transaction notes (#1460) (6)

- `tx-detail-contact` (light and dark) (also Marketplace)
- `tx-detail-fiat` (light and dark)
- `txDetail` (light and dark)

## Quick Receive (#1461) (2)

- `unlock` (light and dark)

## Top Up from Shielded (#1472) (2)

- `profile-top-up-amount` (light and dark) (also Marketplace)

## Home invitation card (#1466) (2)

- `saved-links` (light and dark)

## Descriptor wallet.dat export (#1483) (2)

- `settings-exportSheet` (light and dark)


## Later checkpoints

The extra username, top-up, and withdrawal tests each stopped at the first
stale screenshot on main, in both themes. Once those references were fixed,
18 later checkpoints in those same tests also needed the Marketplace item.

- Extra username — name entry, available-name confirmation, completion, primary-name chooser, and contested-name confirmation.
- Top-up — quote and completion.
- Withdrawal — quote and completion.

## PR merge base

The rerun at `4e63b3e601e9d61f2f7141edcd450ebed26185c7` reported
**314 passed, 202 failed**. #1519 refreshed the light and dark
`held-exit-cancel-move-done` references. Every other failure listed here
reproduced on that revision.

#1520 then landed at `7a6ccab3b7c767fb848e2ee2cc28468f1195a8b5`.
The complete rerun reported the same 314 passed and 202 failed, with the
same screenshot failure set. This is the PR's merge base.

## Playwright test titles

The screenshot names match the Playwright test names except for these first
checkpoints in the multi-screenshot profile tests.

- `profile-extra-name-entry` appears under `visual profile-extra-username`.
- `profile-top-up-amount` appears under `visual profile-top-up`.
- `profile-withdraw-form` appears under `visual profile-withdraw`.
