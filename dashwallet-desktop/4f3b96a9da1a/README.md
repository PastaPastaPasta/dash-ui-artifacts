# DashPay Desktop — desktop redesign

Before (left): `623180e25412dd360c4f0b06aeba9573ae2e8c5a`. After (right): `4f3b96a9da1a492632b0e83d2db1068b5739ad87`. Light is the top row, dark the bottom row.
All stills are losslessly tiled 2× captures, 1280 × 820 CSS pixels except narrow and rail (920 × 600).
Only the desktop Playwright fixture backend was used, in the pinned Chromium container, en-US, clock fixed to October 6, 2026 at noon. No live wallet, keys, peers or chain data.

| State | Fixture and interaction |
| --- | --- |
| Home, private, wallet, bell, transfer | `dashpay-avatars`; balance toggle, wallet picker, notification popover and transfer sheet |
| Tooltip | `dashpay-avatars`; hover Core and move onto the explanation |
| Collapse, expand | `dashpay-avatars`; hover the panel toggle in each sidebar state |
| ContactPay | `dashpay-registered`; Send to Bob Builder, 0.01 DASH, before confirmation |
| Activity, detail, contacts, search | `dashpay-avatars`; first transaction (Marta), Bob Builder, username query `234` |
| Pay, receive, settings, CoinJoin, profile, notifications, tools, marketplace, joinDashPay, walletConnect | `dashpay-registered`; named route, WalletConnect enabled through Settings |
| Masternodes | `governance`, proposals |
| Fiat, swap, explore | `fiat`, local currency and Swap, then gift cards enabled in Settings |
| Resume | `coinjoin-resume`, paused mixing |
| Narrow, rail | `dashpay-avatars`, minimum supported desktop size, sidebar expanded and collapsed with Send hovered |
| Lock, welcome | `dashpay-avatars` locked and `no-wallet` onboarding |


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

### lock

![lock](lock.png)

### marketplace

![marketplace](marketplace.png)

### masternodes

![masternodes](masternodes.png)

### narrow

![narrow](narrow.png)

### notifications

![notifications](notifications.png)

### pay

![pay](pay.png)

### private

![private](private.png)

### profile

![profile](profile.png)

### rail

![rail](rail.png)

### receive

![receive](receive.png)

### resume

![resume](resume.png)

### search

![search](search.png)

### settings

![settings](settings.png)

### swap

![swap](swap.png)

### tools

![tools](tools.png)

### tooltip

![tooltip](tooltip.png)

### transfer

![transfer](transfer.png)

### wallet

![wallet](wallet.png)

### walletConnect

![walletConnect](walletConnect.png)

### welcome

![welcome](welcome.png)
