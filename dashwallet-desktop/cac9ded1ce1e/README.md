# DashPay Desktop — desktop redesign

Before (left): `1e9139333e96330298639543585ed0a17f663c61`. After (right): `cac9ded1ce1ebe5a5b048d4d6d427a9d7a365a7b`. Light is the top row, dark the bottom row.
Finder, matches, filtered, empty, destination, portuguese and definitions show the new page-finding flow at the head only.
All stills are losslessly tiled 2× captures, 1280 × 820 CSS pixels except narrow and rail (920 × 600).
The GIF steps through the live finder from Home to CoinJoin settings (light, 1× playback).
Only the desktop Playwright fixture backend was used, in the pinned Chromium container, en-US and pt-BR, clock fixed to October 6, 2026 at noon. No live wallet, keys, peers or chain data.

| State | Fixture and interaction |
| --- | --- |
| Home, private, wallet, bell, transfer | `dashpay-avatars`; balance toggle, wallet picker, notification popover and transfer sheet |
| Tooltip | `dashpay-avatars`; hover Core and move onto the explanation |
| Portuguese, definitions | `funded`, pt-BR; open the finder, then search `definições` |
| Activity, detail, contacts, search | `dashpay-avatars`; first transaction (Marta), Bob Builder, username query `234` |
| Pay, receive, settings, CoinJoin, profile, notifications, tools, marketplace, joinDashPay, walletConnect | `dashpay-registered`; named route, WalletConnect enabled through Settings |
| Masternodes | `governance`, proposals |
| Fiat, swap, explore | `fiat`, local currency and Swap, then gift cards enabled in Settings |
| Resume | `coinjoin-resume`, paused mixing |
| Narrow, rail | `dashpay-avatars`, minimum supported desktop size, sidebar expanded and collapsed with Send hovered |
| Lock, welcome | `dashpay-avatars` locked and `no-wallet` onboarding |
| Finder, matches, filtered, destination, empty | `dashpay-avatars`; search `coinjoin`, arrow down to Settings, Enter, then search `xyz` |


### activity

![activity](activity.png)

### bell

![bell](bell.png)

### coinJoin

![coinJoin](coinJoin.png)

### contacts

![contacts](contacts.png)

### definitions

![definitions](definitions.png)

### destination

![destination](destination.png)

### detail

![detail](detail.png)

### empty

![empty](empty.png)

### explore

![explore](explore.png)

### fiat

![fiat](fiat.png)

### filtered

![filtered](filtered.png)

### finder

![finder](finder.png)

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

### matches

![matches](matches.png)

### narrow

![narrow](narrow.png)

### notifications

![notifications](notifications.png)

### pay

![pay](pay.png)

### portuguese

![portuguese](portuguese.png)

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

### navigation

![navigation](navigation.gif)
