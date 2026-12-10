# Dash Forge PR 975 review comparisons

These images compare the reviewed PR at `b09d0d0c00a2d4699c19d9f197b9cb4c1f565390` (left) with the revised PR at `3b5a235cfde7e061d14448f9808a4bd3df1ea10e` (right). Each column shows the same mounted React components and synthetic testnet identity rendered in Chromium at 390 CSS pixels, at 2× scale, with light above dark. Network calls were blocked. The visible balance is 0.000099 DASH except in the pasted-key banner, where it covers registration.

| Surface | Visible change |
|---|---|
| [Signed-in header](signed-in.png) | Theme control moves beside the jump box. |
| [Signed-out header](signed-out.png) | Navigation and jump row use the same gutter. |
| [Measured admission](admission.png) | The estimate says “about.” |
| [Unmeasured admission](estimate.png) | The shortfall is shown without a claim about Platform admission. |
| [Key fee and write](combined.png) | The sheet identifies what the combined shortfall covers. |
| [Expired stored key](renew.png) | The renewal fee and available actions. |
| [Missing key](missing.png) | The sheet quotes the first-registration estimate. |
| [Expired pasted key](pasted.png) | The sheet offers to use a limited key. |
| [Pasted-key banner](pasted-banner.png) | The banner offers the same action. |

The balance-sheet captures supply the same synthetic reason to both revisions to compare their rendering. The guard and sheet tests separately exercise how the shortfall is calculated, how a partial top-up behaves and where Continue leads. Fiat notes are tested with a fixed USD rate. The screenshot fixture uses the default fiat settings.

At 360 and 390 px, both themes and both sign-in states were checked in Chromium. On the revised header, the menu and jump field start at x=16 px, the rightmost account or sign-in control ends 16 px from the edge, and document width equals viewport width. The reviewed signed-in 360 px fixture had 22 px of horizontal overflow.
