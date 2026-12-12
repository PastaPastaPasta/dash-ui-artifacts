# DashPay Desktop — desktop redesign

Before (left): `8563768342b8cfe29f89515c1421e0868dc3b682`. After (right): `c3b43d42d306c58bd4a5733c64db6351514d8f65`. Light is the top row, dark the bottom row.
The 72 walkthrough plates are losslessly tiled 2× captures, 1280 × 820 CSS pixels except the narrow states, rail and compact proposal credential (920 × 600). The 32 gallery sheets cover every changed Chromium baseline at reduced size, each row labelled, in light before/after then dark before/after order.
Only the desktop Playwright fixture backend was used, in pinned Chromium, en-US except the expanded-English voting comparison. The walkthrough clock is fixed to October 6, 2026 at noon. No live wallet, keys, peers or chain data.

| State | Fixture and interaction |
| --- | --- |
| Home, private, wallet, bell, transfer | `dashpay-avatars`; balance toggle, wallet picker, notification popover and transfer sheet |
| Tooltip | `dashpay-avatars`; hover Core and move onto the explanation |
| Tooltip focus | `dashpay-avatars`; keyboard focus on Core |
| Proposal review, narrow and credential | `governance`; 3 payments of 12.5, then 920 × 600 before and after expanding JSON and focusing the passphrase |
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
| Names narrow | `names`, username voting at 920 × 600, expanded English (en-XA) |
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

### gallery-01

![gallery-01](gallery-01.png)

### gallery-02

![gallery-02](gallery-02.png)

### gallery-03

![gallery-03](gallery-03.png)

### gallery-04

![gallery-04](gallery-04.png)

### gallery-05

![gallery-05](gallery-05.png)

### gallery-06

![gallery-06](gallery-06.png)

### gallery-07

![gallery-07](gallery-07.png)

### gallery-08

![gallery-08](gallery-08.png)

### gallery-09

![gallery-09](gallery-09.png)

### gallery-10

![gallery-10](gallery-10.png)

### gallery-11

![gallery-11](gallery-11.png)

### gallery-12

![gallery-12](gallery-12.png)

### gallery-13

![gallery-13](gallery-13.png)

### gallery-14

![gallery-14](gallery-14.png)

### gallery-15

![gallery-15](gallery-15.png)

### gallery-16

![gallery-16](gallery-16.png)

### gallery-17

![gallery-17](gallery-17.png)

### gallery-18

![gallery-18](gallery-18.png)

### gallery-19

![gallery-19](gallery-19.png)

### gallery-20

![gallery-20](gallery-20.png)

### gallery-21

![gallery-21](gallery-21.png)

### gallery-22

![gallery-22](gallery-22.png)

### gallery-23

![gallery-23](gallery-23.png)

### gallery-24

![gallery-24](gallery-24.png)

### gallery-25

![gallery-25](gallery-25.png)

### gallery-26

![gallery-26](gallery-26.png)

### gallery-27

![gallery-27](gallery-27.png)

### gallery-28

![gallery-28](gallery-28.png)

### gallery-29

![gallery-29](gallery-29.png)

### gallery-30

![gallery-30](gallery-30.png)

### gallery-31

![gallery-31](gallery-31.png)

### gallery-32

![gallery-32](gallery-32.png)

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

### namesNarrow

![namesNarrow](namesNarrow.png)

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

### proposalCredential

![proposalCredential](proposalCredential.png)

### proposalNarrow

![proposalNarrow](proposalNarrow.png)

### proposalReview

![proposalReview](proposalReview.png)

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

### tooltipFocus

![tooltipFocus](tooltipFocus.png)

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
