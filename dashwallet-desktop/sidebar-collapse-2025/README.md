# Sidebar collapse comparison

The captures compare the sidebar for [dashwallet-desktop issue #2025](https://github.com/PastaPastaPasta/dashwallet-desktop/issues/2025).

| Capture | Source revision |
| --- | --- |
| Before | `447920c6bcfbbe159e21f5abece6df6a78d1a8d5` |
| After | `9d0cf42ff22505db6abda50a5eba9fd73891f742` |

Both revisions show the Home view of the same `dashpay-registered` Testnet fixture, with Home selected and two contact requests. Each screenshot used a 1280×800 renderer viewport at 2× scale, the macOS user agent for ⌘B behavior, and a fixed clock at 12:00 UTC on October 6, 2026. Light and dark each show the expanded sidebar, collapsed rail, Pay tooltip, and the sync status in both layouts. The status images crop the bottom 64 renderer pixels.

The before tooltip is the browser's native title tooltip. The after tooltip inherits the renderer's theme. The light-mode recording shows a button click to collapse, then ⌘B to expand.

[SHA-256 checksums](SHA256SUMS)
