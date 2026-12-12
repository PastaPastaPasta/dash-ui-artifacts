# DashPay Desktop — desktop redesign

Before (left): `ba3cc2b93fe757d8a3bf93d5890f63230e628394`. After (right): `23ca53329946dbed20acb85c8eb2fc34feda99c2`. Light is the top row, dark the bottom row.
All stills are losslessly tiled 2× captures, 1280 × 820 CSS pixels except the narrow states and rail (920 × 600).
Only the desktop Playwright fixture backend was used, in the pinned Chromium container, en-US, clock fixed to October 6, 2026 at noon. No live wallet, keys, peers or chain data.

| State | Fixture and interaction |
| --- | --- |
| Home, private, wallet, bell, transfer | `dashpay-avatars`; balance toggle, wallet picker, notification popover and transfer sheet |
| Tooltip | `dashpay-avatars`; hover Core and move onto the explanation |
| Collapse, expand | `dashpay-avatars`; hover the panel toggle in each sidebar state |
| ContactPay | `dashpay-registered`; Send to Bob Builder, 0.01 DASH, before confirmation |
| Activity, detail, contacts, search | `dashpay-avatars`; first transaction (Marta), Bob Builder, username query `234` |
| Pay, receive, settings, CoinJoin, profile, notifications, tools, marketplace, joinDashPay, walletConnect | `dashpay-registered`; named route, WalletConnect enabled through Settings |
| Member and notifications narrow | `dashpay-registered`, minimum size; contacts and new activity before opening the bell |
| Readiness and share | Expand signup funding checks, or open a member's share sheet; new entry points, after only |
| Share waiting | Member panel while the username link query is held, after only |
| Notifications avatars | `dashpay-avatars`, open Notifications directly |
| Signup, signup narrow, waiting, watch-only, shortfall, FAQ and vote info | `dashpay-no-identity`, `dashpay-waiting-for-sync`, `dashpay-watch-only` or `empty` with no Shielded balance |
| Vote, instant, short, ok, failed | `dashpay-contest-pending`, `dashpay-contest-no-temporary`, `dashpay-contest-instant-short`, `dashpay-instant-ok`, `dashpay-instant-failed` |
| Platform receive, Shielded receive | `funded` on Platform, then Shielded syncing, locked, mixing-only and watch-only fixtures |
| Receive fiat, requests | `fiat`, $25.50 before and after creating a request |
| Masternodes | `governance`, proposals |
| Fiat, swap, explore | `fiat`, local currency and Swap, then gift cards enabled in Settings |
| Resume | `coinjoin-resume`, paused mixing |
| Mixing held | `coinjoin-resume-held`, paused mixing with held coins |
| Core pending, Core settled | `pools-absent`, then the settled Core balance from the Home regression test |
| Notices, noticesNarrow | `dropped-one`, backup due, protocol upgrade, default and minimum window sizes |
| Narrow, rail | `dashpay-avatars`, minimum supported desktop size, sidebar expanded and collapsed with Send hovered |
| Lock, welcome | `dashpay-avatars` locked and `no-wallet` onboarding |
| Trezor setup, verified address, PSBT | `no-wallet` confirm address, `watch-only` Receive after verification, `funded` Tools with a fixture PSBT |
| Security and quick unlock | `funded`, simulated Touch ID available, then enrollment sheet |


### activity

![activity](activity.png)

### bell

![bell](bell.png)

### coinJoin

![coinJoin](coinJoin.png)

### collapse

![collapse](collapse.png)

### contactPay

![contactPay](contactPay.png)

### contacts

![contacts](contacts.png)

### corePending

![corePending](corePending.png)

### coreSettled

![coreSettled](coreSettled.png)

### detail

![detail](detail.png)

### expand

![expand](expand.png)

### explore

![explore](explore.png)

### fiat

![fiat](fiat.png)

### home

![home](home.png)

### joinDashPay

![joinDashPay](joinDashPay.png)

### joinFaq

![joinFaq](joinFaq.png)

### lock

![lock](lock.png)

### marketplace

![marketplace](marketplace.png)

### masternodes

![masternodes](masternodes.png)

### memberNarrow

![memberNarrow](memberNarrow.png)

### mixingHeld

![mixingHeld](mixingHeld.png)

### narrow

![narrow](narrow.png)

### notices

![notices](notices.png)

### noticesNarrow

![noticesNarrow](noticesNarrow.png)

### notifications

![notifications](notifications.png)

### notificationsAvatars

![notificationsAvatars](notificationsAvatars.png)

### notificationsNarrow

![notificationsNarrow](notificationsNarrow.png)

### pay

![pay](pay.png)

### platformReceive

![platformReceive](platformReceive.png)

### private

![private](private.png)

### profile

![profile](profile.png)

### psbt

![psbt](psbt.png)

### quickUnlock

![quickUnlock](quickUnlock.png)

### rail

![rail](rail.png)

### readiness

![readiness](readiness.png)

### receive

![receive](receive.png)

### receiveFiat

![receiveFiat](receiveFiat.png)

### requests

![requests](requests.png)

### resume

![resume](resume.png)

### search

![search](search.png)

### security

![security](security.png)

### settings

![settings](settings.png)

### share

![share](share.png)

### shareWaiting

![shareWaiting](shareWaiting.png)

### shielded-locked

![shielded-locked](shielded-locked.png)

### shielded-mixing-only

![shielded-mixing-only](shielded-mixing-only.png)

### shielded-syncing

![shielded-syncing](shielded-syncing.png)

### shielded-watch-only

![shielded-watch-only](shielded-watch-only.png)

### signup

![signup](signup.png)

### signupNarrow

![signupNarrow](signupNarrow.png)

### signupShort

![signupShort](signupShort.png)

### signupWait

![signupWait](signupWait.png)

### signupWatch

![signupWatch](signupWatch.png)

### swap

![swap](swap.png)

### tools

![tools](tools.png)

### tooltip

![tooltip](tooltip.png)

### transfer

![transfer](transfer.png)

### trezorReceive

![trezorReceive](trezorReceive.png)

### trezorSetup

![trezorSetup](trezorSetup.png)

### vote

![vote](vote.png)

### voteFailed

![voteFailed](voteFailed.png)

### voteInstant

![voteInstant](voteInstant.png)

### voteOk

![voteOk](voteOk.png)

### voteShort

![voteShort](voteShort.png)

### votingInfo

![votingInfo](votingInfo.png)

### wallet

![wallet](wallet.png)

### walletConnect

![walletConnect](walletConnect.png)

### welcome

![welcome](welcome.png)
