# DashPay instant username evidence for PR 1525

Base revision `e9013a83e23449213c9dae3f189402764a35ca85`

PR head `efee4a843919dcc5138123f884a836255a5d7c41`

The Playwright fixture build used Chromium, a 1280×820 viewport, and the same synthetic inputs at both revisions.
The requested name was @diana and the suggested instant name was @diana2. @alice3 was already taken.
The invitation came from fixture @bob and carried 0.30 tDASH. The extra-name fixture owned @alice and had 0.24 tDASH in its identity balance.
For the funding-refusal state, the voucher carried 0.25 tDASH or the existing identity held 0.22 tDASH.

| Flow and theme | State | Source revision | Image | SHA-256 |
| --- | --- | --- | --- | --- |
| invitation · light | Confirmation | `e9013a83e23449213c9dae3f189402764a35ca85` | [PNG](comparison/before/invitation/light/confirm.png) | `64341b18a7c8f944da5b9f6782e24b6fe951e20286272c709640619bed5704a0` |
| invitation · light | Voting started | `e9013a83e23449213c9dae3f189402764a35ca85` | [PNG](comparison/before/invitation/light/voting.png) | `b44b133e4eb805c02f02d8974c3f53a8b31936c1619cc3191a6188e920019bb1` |
| invitation · light | Registration progress | `e9013a83e23449213c9dae3f189402764a35ca85` | [PNG](comparison/before/invitation/light/progress.png) | `856a3b1c8ae970f30e0510ee11109e9ad9aef45e73ce379613b24beee26eb66e` |
| invitation · dark | Confirmation | `e9013a83e23449213c9dae3f189402764a35ca85` | [PNG](comparison/before/invitation/dark/confirm.png) | `0d0b596f6b7a5b23309ca394d4715b6a41853a0cf747ff633ec704d1a99411c5` |
| invitation · dark | Voting started | `e9013a83e23449213c9dae3f189402764a35ca85` | [PNG](comparison/before/invitation/dark/voting.png) | `80802c465a2cac9e4dacbf1ad62e98b34451af076d000a9cf21ecbe2778bf621` |
| invitation · dark | Registration progress | `e9013a83e23449213c9dae3f189402764a35ca85` | [PNG](comparison/before/invitation/dark/progress.png) | `82f2e2ea978d8e941f044a44484a205814dd73c634aaa21626787317c7a7ed79` |
| extra · light | Confirmation | `e9013a83e23449213c9dae3f189402764a35ca85` | [PNG](comparison/before/extra/light/confirm.png) | `fb9aefc499ff17ac1d8da157f64b610b22609396955528f52f53b179c324ceb1` |
| extra · light | Voting started | `e9013a83e23449213c9dae3f189402764a35ca85` | [PNG](comparison/before/extra/light/voting.png) | `c7455eaddf2b9a0b3ddf0120e723b6447ec9f1160bfc6dc25f5c6f1edfceb4cc` |
| extra · dark | Confirmation | `e9013a83e23449213c9dae3f189402764a35ca85` | [PNG](comparison/before/extra/dark/confirm.png) | `2a716812587fa8fefc64f825f9881012bc021745a1f736d12b8655ed1af57f05` |
| extra · dark | Voting started | `e9013a83e23449213c9dae3f189402764a35ca85` | [PNG](comparison/before/extra/dark/voting.png) | `1f624c82d1d142fde74da543743d05357c9d15599a9894cf906ba2e22d021abb` |
| invitation · light | Default instant username offer | `efee4a843919dcc5138123f884a836255a5d7c41` | [PNG](comparison/after/invitation/light/offer.png) | `5c32655e6d29b126a06004a229bcff50808ad2616e77228d7fd09348555b3de3` |
| invitation · light | Suggested instant username | `efee4a843919dcc5138123f884a836255a5d7c41` | [PNG](comparison/after/invitation/light/instant.png) | `f842d7a2a3e2ac4c21babd7810e4cc2d3a713265d72226d34cf75c21252a7c61` |
| invitation · light | Taken instant username check | `efee4a843919dcc5138123f884a836255a5d7c41` | [PNG](comparison/after/invitation/light/taken.png) | `0ee2aafdcf4b1cbee09fb6ac1553659939b019c8c18f9142a7750dd960ee1b1b` |
| invitation · light | Confirmation | `efee4a843919dcc5138123f884a836255a5d7c41` | [PNG](comparison/after/invitation/light/confirm.png) | `d38f34bd0c3042a563682c55d0f35a35b6b90072919cd654d43b91698465e2bf` |
| invitation · light | Registration progress | `efee4a843919dcc5138123f884a836255a5d7c41` | [PNG](comparison/after/invitation/light/progress.png) | `856a3b1c8ae970f30e0510ee11109e9ad9aef45e73ce379613b24beee26eb66e` |
| invitation · light | Voting started | `efee4a843919dcc5138123f884a836255a5d7c41` | [PNG](comparison/after/invitation/light/voting.png) | `f4fa44c388831f7a10b439eb2c6f80111f056d37502a37916a0b4a428d605fd7` |
| invitation · dark | Default instant username offer | `efee4a843919dcc5138123f884a836255a5d7c41` | [PNG](comparison/after/invitation/dark/offer.png) | `d725f762a50a7f9a1ff09e16a803595ee911401248e7fe83dce8d59e3493f226` |
| invitation · dark | Suggested instant username | `efee4a843919dcc5138123f884a836255a5d7c41` | [PNG](comparison/after/invitation/dark/instant.png) | `0f020be914de10236068b39f77c6b98778db66243d9e46a047c488081d7fc656` |
| invitation · dark | Taken instant username check | `efee4a843919dcc5138123f884a836255a5d7c41` | [PNG](comparison/after/invitation/dark/taken.png) | `a2e0491e6274e1070bc815a9c06ca4123e53a1a4e9d3a7d94d6586df4dc768d7` |
| invitation · dark | Confirmation | `efee4a843919dcc5138123f884a836255a5d7c41` | [PNG](comparison/after/invitation/dark/confirm.png) | `fe2ed6dc45edce5e2380bee7a7f772406ee80c61641028d2b216cdc04ba891e2` |
| invitation · dark | Registration progress | `efee4a843919dcc5138123f884a836255a5d7c41` | [PNG](comparison/after/invitation/dark/progress.png) | `82f2e2ea978d8e941f044a44484a205814dd73c634aaa21626787317c7a7ed79` |
| invitation · dark | Voting started | `efee4a843919dcc5138123f884a836255a5d7c41` | [PNG](comparison/after/invitation/dark/voting.png) | `36d3750a509b4d65b13d030b0932bdf877d93e1f60cb987f8eea375e1c509342` |
| extra · light | Default instant username offer | `efee4a843919dcc5138123f884a836255a5d7c41` | [PNG](comparison/after/extra/light/offer.png) | `6a0b8ca1b092960a305a015e90c13a9e54ca26dcf0bb87d3e5b3d1341ca79913` |
| extra · light | Suggested instant username | `efee4a843919dcc5138123f884a836255a5d7c41` | [PNG](comparison/after/extra/light/instant.png) | `ed14c6ae377b5b4523c773d90b12d75dfee0933e8f90771a69ed9b3c9b6bf3e8` |
| extra · light | Taken instant username check | `efee4a843919dcc5138123f884a836255a5d7c41` | [PNG](comparison/after/extra/light/taken.png) | `17856a1ac1c714d4469fc09afcdf2f37dcd2a6688780c7a1ad4b1ffe092bceb3` |
| extra · light | Confirmation | `efee4a843919dcc5138123f884a836255a5d7c41` | [PNG](comparison/after/extra/light/confirm.png) | `94761dfe1e55a09e2f834de595cb6c088156c709be8718491e217f367d41cbdc` |
| extra · light | Registration progress | `efee4a843919dcc5138123f884a836255a5d7c41` | [PNG](comparison/after/extra/light/progress.png) | `1885d9cc708cf5efa5559d67d0ff69d909a438f3be64f144bd3dde330a00fdeb` |
| extra · light | Voting started | `efee4a843919dcc5138123f884a836255a5d7c41` | [PNG](comparison/after/extra/light/voting.png) | `63371866f695480539e93136b1dd58084abab20fc1e6a0ab440b19d62f319730` |
| extra · dark | Default instant username offer | `efee4a843919dcc5138123f884a836255a5d7c41` | [PNG](comparison/after/extra/dark/offer.png) | `f989b93e61c1e8387651a970736a24fd764370fff080d2a9b8c6302875f03e2b` |
| extra · dark | Suggested instant username | `efee4a843919dcc5138123f884a836255a5d7c41` | [PNG](comparison/after/extra/dark/instant.png) | `31e4e6ee3b2fb2592dfd4f6f181a55bcadf66a8a5dc5ed00e9e8138f89ae553e` |
| extra · dark | Taken instant username check | `efee4a843919dcc5138123f884a836255a5d7c41` | [PNG](comparison/after/extra/dark/taken.png) | `b5c368fc6578ddffda1dd5090c5a185bab240a67f497e3846e686cfa6e2a98b4` |
| extra · dark | Confirmation | `efee4a843919dcc5138123f884a836255a5d7c41` | [PNG](comparison/after/extra/dark/confirm.png) | `ce8ed22008ba4d81ced2d347aabf20a7c74162bcfe57bc05e97013f14f9f17c0` |
| extra · dark | Registration progress | `efee4a843919dcc5138123f884a836255a5d7c41` | [PNG](comparison/after/extra/dark/progress.png) | `314f82f0cddba047c3430b649a1f5ae60ee746859fc2189ffca14636a07b5f4a` |
| extra · dark | Voting started | `efee4a843919dcc5138123f884a836255a5d7c41` | [PNG](comparison/after/extra/dark/voting.png) | `656cc8fb7d99342db3e77472bd9501a2e2e3df6c1bdab2e1cc209be6dab273ad` |
| invitation · light | Funding cannot cover both names | `efee4a843919dcc5138123f884a836255a5d7c41` | [PNG](comparison/after/invitation/light/underfunded.png) | `3820dcdb416038025743b5977673bcc9e7d517dcb4e585841b34a6a1a3d215e4` |
| invitation · light | Instant username refused after voting began | `efee4a843919dcc5138123f884a836255a5d7c41` | [PNG](comparison/after/invitation/light/refused.png) | `4b0215a2af4893d784cdf66c278ef26aa9e41f2874da1ca8dd6f6c17a0196647` |
| invitation · dark | Funding cannot cover both names | `efee4a843919dcc5138123f884a836255a5d7c41` | [PNG](comparison/after/invitation/dark/underfunded.png) | `75048711997172176d4c44ead60a0f3a7c80c4c485a259e22f468b1458ff82ae` |
| invitation · dark | Instant username refused after voting began | `efee4a843919dcc5138123f884a836255a5d7c41` | [PNG](comparison/after/invitation/dark/refused.png) | `864aff9a75f253815165f808fb18e7b78a52231ebabef4860a37719b5589bbc2` |
| extra · light | Funding cannot cover both names | `efee4a843919dcc5138123f884a836255a5d7c41` | [PNG](comparison/after/extra/light/underfunded.png) | `08090fd9504b8ffefbbaefe14aa75ea1bbd3ded98d748d23f626866148d7eee1` |
| extra · light | Instant username refused after voting began | `efee4a843919dcc5138123f884a836255a5d7c41` | [PNG](comparison/after/extra/light/refused.png) | `7d88b3bc8e632c1a5e3906cdb5c4a5cf65d7877268854052149883be44b00b62` |
| extra · light | Top-up for the extra-name shortfall | `efee4a843919dcc5138123f884a836255a5d7c41` | [PNG](comparison/after/extra/light/top-up.png) | `7f8a27b21bdc82f079c6af717c21db8f568870161030c99b6d995bfb644f1e1b` |
| extra · dark | Funding cannot cover both names | `efee4a843919dcc5138123f884a836255a5d7c41` | [PNG](comparison/after/extra/dark/underfunded.png) | `24f9742f8ad4360489b702cfaaccb432b08abaf1f7f14727b4bb1da1a7b91d57` |
| extra · dark | Instant username refused after voting began | `efee4a843919dcc5138123f884a836255a5d7c41` | [PNG](comparison/after/extra/dark/refused.png) | `d624fec7e0e4a078cac48d431de399b89fe63930d0f2acd8b8c03a2262b057db` |
| extra · dark | Top-up for the extra-name shortfall | `efee4a843919dcc5138123f884a836255a5d7c41` | [PNG](comparison/after/extra/dark/top-up.png) | `447fa84f869228bfe6c7898480d78f2f68c395c975134b2fda664f47c6e2604b` |
