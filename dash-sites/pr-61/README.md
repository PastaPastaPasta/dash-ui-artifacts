# dash-sites PR 61: comments, polls and "Sign in with Dash" on a published site

| | Revision |
| --- | --- |
| `after/` | head `9d1d3d6bb1db991b68e7e52656cb2cf06ba460ee` |

There is no `before/`: none of these screens exist on `main`. This set replaces the one captured at `c82ea91`, which showed a separate write site that the design no longer has.

Every file comes in four versions: `-desktop-light`, `-desktop-dark` (1440x900), `-phone-light`, `-phone-dark` (390x844), all at 2x, in headless Chromium.

**Captured on testnet.** The files without a `staged-` prefix come from one run of `node e2e/social-widgets.mjs` on testnet, with the testnet builder built from this revision, a local copy of the shell, and the site `comments-demo-2612.dash` published by the run. The wallet is the test's scripted one. The site is the Community template in its Night look, which is dark in both colour schemes; the builder and the editor follow the system scheme. The names (`outside-demo-2511.dash`, `p2p.dash`, `rawpath2026.dash`) are test names, and the comments are the test's own text, from this run and from earlier ones on the same site.

| File | What it shows |
| --- | --- |
| `builder-comment-settings-*` | the editor's Design panel: who may comment, and the moderators |
| `builder-publish-cost-*` | the builder before publishing: the price with the poll and who may comment |
| `builder-reopened-settings-*` | another browser opens the site for editing and reads who may comment back from Dash Platform |
| `builder-after-other-browser-*` | the first browser's editor after the other browser took the moderator off |
| `site-empty-*`, `site-signed-out-*` | the published site before signing in |
| `visitor-signin-code-*`, `visitor-signin-answered-*` | the sign-in dialog: the code and what the key can do, then whose wallet answered |
| `dialog-comment-*`, `dialog-reply-*`, `dialog-delete-*`, `dialog-vote-*` | what is shown before each write |
| `dialog-vote-refused-*` | a second vote refused before anything is paid |
| `site-visitor-waiting-*` | the visitor's own comment, marked as waiting for approval |
| `site-moderator-queue-*`, `dialog-approve-*`, `site-approved-*` | the moderator's queue, approving, and the comment shown |
| `dialog-hide-*`, `site-moderator-hidden-*` | the moderator hiding a comment |
| `site-show-more-after-hide-*` | "Show more" on a page read before a hide: the hidden comment stays hidden |
| `dialog-owner-hide-*`, `site-moderator-owner-hid-*` | the owner hides a comment; the moderator is not offered "Show again" on it |
| `site-invited-signed-out-*`, `site-invited-not-invited-*` | the site under "only people you invite", signed out and signed in but not invited |

**Staged.** The `staged-*` files show states the testnet run does not reach. Each is the real view function of this revision (`commentsParts`, `pollParts`, `dialogParts` in `packages/builder/src/widgets/views.ts`) drawn with a fixed state and the widgets' own stylesheet on a plain page. `staged-widgets-not-loaded-*` is the built `/dash-widgets.js` on a page whose second script answers 404.

| File | What it shows |
| --- | --- |
| `staged-comments-visitor-waiting-*`, `staged-comments-moderator-count-*`, `staged-comments-count-on-platform-*` | a thread as a visitor and as a moderator, and the count of comments on Dash Platform |
| `staged-comments-not-known-*`, `staged-dialog-not-known-*` | Dash Platform never said whether a write landed |
| `staged-dialog-code-*`, `staged-dialog-answered-*` | the sign-in dialog at a `dash.site` address |
| `staged-dialog-review-comment-*` | reviewing a comment |
| `staged-dialog-show-outranked-*` | "Show again" refused because the owner's decision comes first |
| `staged-dialog-reply-hidden-parent-*` | a reply refused because the comment it answers is no longer shown |
| `staged-dialog-session-changed-*` | the sign-in changed in another tab |
| `staged-poll-voted-newer-*`, `staged-poll-missing-*` | a poll after voting, and a poll Dash Platform does not hold |
| `staged-widgets-not-loaded-*` | the three blocks when their script did not load |

SHA-256:

```
10a74acba52f7d472ea35f58f093a682506f0fa48a286aabb2c1a774f1f8a720  after/builder-after-other-browser-desktop-dark.png
c6d1bf0d88d74ad73dfbfe12d1e1eec598b94f3a3a9f983eb85cd41801a96770  after/builder-after-other-browser-desktop-light.png
010539484c488a284cece891252c28ee22236565622debc8b8f74abbd38b2114  after/builder-after-other-browser-phone-dark.png
360ce29c767ef8b92dfc2c6d511f140a3adc9cbfccfbe48ce45789d9be3e1397  after/builder-after-other-browser-phone-light.png
cf4d62b9e9826e5b931087006ae9d8a560fd433110e29a87ceeecaf02d6a3515  after/builder-comment-settings-desktop-dark.png
ed98e94d4586b39bc9a8b4889d22a4e0a6cbe85a2dfa390c4dac67516e6fbb62  after/builder-comment-settings-desktop-light.png
93ce873d627d04bf0b23e7b6532fb8299327efc3c1abc23162e01bb52e55f9bb  after/builder-comment-settings-phone-dark.png
e41c0755c062329ee94933c1f34d027d422f07c6b40a0200f528b87550f8065a  after/builder-comment-settings-phone-light.png
421df52b3984f63689042e0a2617d21b9b0c01caa3504ef1bee00463eaf08bc1  after/builder-publish-cost-desktop-dark.png
1ac92a1eccc9a8d7786e40b13878043410771ac82402bf68912f586a39f38212  after/builder-publish-cost-desktop-light.png
4ece1d157154e58bfc9878f2a21f06269309764df6cd80070ea5176d751f2696  after/builder-publish-cost-phone-dark.png
570cde3a1f34e4c83b697c9918913c16b04c04ca68d3d6ee1732284fa253841f  after/builder-publish-cost-phone-light.png
4595367814ece39fb8a2cf6740f271adfd7fe3367979ff9ccb07ca3bbd29cc91  after/builder-reopened-settings-desktop-dark.png
a32ccac91994cdc9e867ffa466979970767522add512c5663258a91ca951615e  after/builder-reopened-settings-desktop-light.png
2b20cca4592b00d790333fc71473ea6146b985123bc209d3362bb25ce2173ee3  after/builder-reopened-settings-phone-dark.png
eb0de41217d732006e29b00969d44a809bb03b2009a259e4220a0b4109b21e6e  after/builder-reopened-settings-phone-light.png
57a865e787f9af6d32d8eebf07dc5597105433377551c68830211cb4997d7369  after/dialog-approve-desktop-dark.png
57a865e787f9af6d32d8eebf07dc5597105433377551c68830211cb4997d7369  after/dialog-approve-desktop-light.png
94ef9b032acbe5236fe395e3ccce18d9da5334431f0cba6ff21f2f2c44a448ea  after/dialog-approve-phone-dark.png
94ef9b032acbe5236fe395e3ccce18d9da5334431f0cba6ff21f2f2c44a448ea  after/dialog-approve-phone-light.png
22ec8bb6b63be0f53754583ca3bb17b7c34897ff54b916065d198e3320a4f3f1  after/dialog-comment-desktop-dark.png
22ec8bb6b63be0f53754583ca3bb17b7c34897ff54b916065d198e3320a4f3f1  after/dialog-comment-desktop-light.png
282b2a42138cdbab4a506f01f512822967a300c72a339d922f25c476b045dac1  after/dialog-comment-phone-dark.png
282b2a42138cdbab4a506f01f512822967a300c72a339d922f25c476b045dac1  after/dialog-comment-phone-light.png
e2f529b47f778cdd3504cf5c794f8dc9fa5b9c3c7f050e48108771446c7cc135  after/dialog-delete-desktop-dark.png
e2f529b47f778cdd3504cf5c794f8dc9fa5b9c3c7f050e48108771446c7cc135  after/dialog-delete-desktop-light.png
31bc38c4fb18d01bc78706e9e6cba58d14a2afd7f0864bc803ae3112c2216ce2  after/dialog-delete-phone-dark.png
31bc38c4fb18d01bc78706e9e6cba58d14a2afd7f0864bc803ae3112c2216ce2  after/dialog-delete-phone-light.png
1eeae71c5a29cea0bfa3974fa9af207b30134f19a7e9aba3f964051c629efebd  after/dialog-hide-desktop-dark.png
1eeae71c5a29cea0bfa3974fa9af207b30134f19a7e9aba3f964051c629efebd  after/dialog-hide-desktop-light.png
ebf5b3b51ed9c0d689c28526f121bdaa99e629576218c0c45e3040cf2daae917  after/dialog-hide-phone-dark.png
ebf5b3b51ed9c0d689c28526f121bdaa99e629576218c0c45e3040cf2daae917  after/dialog-hide-phone-light.png
2515732041c8ddbf6fb2c6e02acb0309d454857f259d638bdacfa865aa56978c  after/dialog-owner-hide-desktop-dark.png
2515732041c8ddbf6fb2c6e02acb0309d454857f259d638bdacfa865aa56978c  after/dialog-owner-hide-desktop-light.png
2a38f3abbefd2df3e1c504b639dce83827f7614b6bb0d8b3634d76668c29ba00  after/dialog-owner-hide-phone-dark.png
2a38f3abbefd2df3e1c504b639dce83827f7614b6bb0d8b3634d76668c29ba00  after/dialog-owner-hide-phone-light.png
dabe925df59442e010e517724929960b3759091dbc5d9ef5da7e485b8a337a3b  after/dialog-reply-desktop-dark.png
dabe925df59442e010e517724929960b3759091dbc5d9ef5da7e485b8a337a3b  after/dialog-reply-desktop-light.png
2d0b3760b8060b9f5cac1424000c94ed3537248c45bb11d8bdee37523f10bd64  after/dialog-reply-phone-dark.png
2d0b3760b8060b9f5cac1424000c94ed3537248c45bb11d8bdee37523f10bd64  after/dialog-reply-phone-light.png
14c248b90b7352c73e4169e151a7726b44d1de23ef573236a5ab565d37e92a90  after/dialog-vote-desktop-dark.png
14c248b90b7352c73e4169e151a7726b44d1de23ef573236a5ab565d37e92a90  after/dialog-vote-desktop-light.png
9501e13990e657e261c2cb017942d246f939f199e3fc66bc81fb28040dda3376  after/dialog-vote-phone-dark.png
9501e13990e657e261c2cb017942d246f939f199e3fc66bc81fb28040dda3376  after/dialog-vote-phone-light.png
79103eb3f1b4c1f5a4750f9b833d51e28ca9ebf4192f1eaefcdc3f0bf8236a48  after/dialog-vote-refused-desktop-dark.png
79103eb3f1b4c1f5a4750f9b833d51e28ca9ebf4192f1eaefcdc3f0bf8236a48  after/dialog-vote-refused-desktop-light.png
4de83fe6b31af0ebec52004c8f9d958057a5f92e7621b0da3ea855ab0625a192  after/dialog-vote-refused-phone-dark.png
4de83fe6b31af0ebec52004c8f9d958057a5f92e7621b0da3ea855ab0625a192  after/dialog-vote-refused-phone-light.png
8df134bb9ed037c4ce8f8f4a5bd4422d7f4d212a26fb87e52d205d0c73544038  after/site-approved-desktop-dark.png
8df134bb9ed037c4ce8f8f4a5bd4422d7f4d212a26fb87e52d205d0c73544038  after/site-approved-desktop-light.png
970fe0908496fa0eb3a2d710f5b73adb51743d736ac777456373516e033d9ed0  after/site-approved-phone-dark.png
970fe0908496fa0eb3a2d710f5b73adb51743d736ac777456373516e033d9ed0  after/site-approved-phone-light.png
01b070d61f77837ea3622cabc998873d65e5faefad22c4002d8e576de81a6a49  after/site-empty-desktop-dark.png
01b070d61f77837ea3622cabc998873d65e5faefad22c4002d8e576de81a6a49  after/site-empty-desktop-light.png
077195b46e87176c62dfa15e2004b990a8e3612fcff49e42f7bb88f5ed43a8a8  after/site-empty-phone-dark.png
077195b46e87176c62dfa15e2004b990a8e3612fcff49e42f7bb88f5ed43a8a8  after/site-empty-phone-light.png
b048c87ec384b24996cf8da6bfc399dad589d41a7865f9e067532aa435d1b463  after/site-invited-not-invited-desktop-dark.png
b048c87ec384b24996cf8da6bfc399dad589d41a7865f9e067532aa435d1b463  after/site-invited-not-invited-desktop-light.png
21a96fda58458befbbd29ff9cb56f5267566d7407258659b2f6c85c91a7766c0  after/site-invited-not-invited-phone-dark.png
21a96fda58458befbbd29ff9cb56f5267566d7407258659b2f6c85c91a7766c0  after/site-invited-not-invited-phone-light.png
c29dd309fe4fa0e7c8b2c89d54389d3eda0ea9a78c8e8b468db9ed03aaa55a22  after/site-invited-signed-out-desktop-dark.png
c29dd309fe4fa0e7c8b2c89d54389d3eda0ea9a78c8e8b468db9ed03aaa55a22  after/site-invited-signed-out-desktop-light.png
8cc336306adeaf216eb5a158a9ac8ecefb66a4979c6cbe4186c7e94aa2383a32  after/site-invited-signed-out-phone-dark.png
8cc336306adeaf216eb5a158a9ac8ecefb66a4979c6cbe4186c7e94aa2383a32  after/site-invited-signed-out-phone-light.png
8c4111e1f4be096fca4782c029ad9bb82fd3c7bb613753779422021cfade0a75  after/site-moderator-hidden-desktop-dark.png
8c4111e1f4be096fca4782c029ad9bb82fd3c7bb613753779422021cfade0a75  after/site-moderator-hidden-desktop-light.png
5c226d5217b89102961933082b8e660391e5b1b01f5da1e5966af3c043383ab1  after/site-moderator-hidden-phone-dark.png
5c226d5217b89102961933082b8e660391e5b1b01f5da1e5966af3c043383ab1  after/site-moderator-hidden-phone-light.png
1e5838e1d39186a1524dcc607eb90ef83c16509fb149891a595d418d66b4b8bd  after/site-moderator-owner-hid-desktop-dark.png
1e5838e1d39186a1524dcc607eb90ef83c16509fb149891a595d418d66b4b8bd  after/site-moderator-owner-hid-desktop-light.png
ef3c5dd6feededa497accac342f06fe1413a1d87ecfe0994bd71ceb403f949ad  after/site-moderator-owner-hid-phone-dark.png
ef3c5dd6feededa497accac342f06fe1413a1d87ecfe0994bd71ceb403f949ad  after/site-moderator-owner-hid-phone-light.png
d8d235979f015c9683ff61b104043d91b906d3853de3fcf9cd8bbb19d981e5f5  after/site-moderator-queue-desktop-dark.png
d8d235979f015c9683ff61b104043d91b906d3853de3fcf9cd8bbb19d981e5f5  after/site-moderator-queue-desktop-light.png
3d69dc8787c105878598a5d774c855e798d9c1063b8973d29ab3e66028ba2c6f  after/site-moderator-queue-phone-dark.png
3d69dc8787c105878598a5d774c855e798d9c1063b8973d29ab3e66028ba2c6f  after/site-moderator-queue-phone-light.png
5c659670dadae8c861852924fccb3e14d0c4119c7319db389a2c33a792d94cb5  after/site-show-more-after-hide-desktop-dark.png
5c659670dadae8c861852924fccb3e14d0c4119c7319db389a2c33a792d94cb5  after/site-show-more-after-hide-desktop-light.png
ebe380053108067597c02c319f3e272af1f6e3c396bff813f3c44859e2f1e714  after/site-show-more-after-hide-phone-dark.png
ebe380053108067597c02c319f3e272af1f6e3c396bff813f3c44859e2f1e714  after/site-show-more-after-hide-phone-light.png
f964876e0716c9f8bd28eb95232fdb14ef818b19626d946fbcede46b88c19de2  after/site-signed-out-desktop-dark.png
60aa4e90f44f11540c19c9d24be05ac51d6e90e4e238332eae6a85fc4a024396  after/site-signed-out-desktop-light.png
39a5d1e6224012f2d25c1467d647d931828365ecec9d7b0259236d3042b30859  after/site-signed-out-phone-dark.png
39a5d1e6224012f2d25c1467d647d931828365ecec9d7b0259236d3042b30859  after/site-signed-out-phone-light.png
daa1d36f88acf76ae3cf86fe281a39578c44485ee659d4b1b4071d4b41a94222  after/site-visitor-waiting-desktop-dark.png
daa1d36f88acf76ae3cf86fe281a39578c44485ee659d4b1b4071d4b41a94222  after/site-visitor-waiting-desktop-light.png
b5dca69fbd4eaa8f2c7fa2ff51a3b7dbd5551e49766b7e1db2ae2ee70d83fc1b  after/site-visitor-waiting-phone-dark.png
b5dca69fbd4eaa8f2c7fa2ff51a3b7dbd5551e49766b7e1db2ae2ee70d83fc1b  after/site-visitor-waiting-phone-light.png
95493069eb627721e7c62a7e37f5a0d1d90c485cc9d5fb2c962a010a0390f19f  after/staged-comments-count-on-platform-desktop-dark.png
6e9339ed86912732b38267cfb5bc80913013975087c35b099ec08d92bfc3a039  after/staged-comments-count-on-platform-desktop-light.png
4c55b5b49329ff97f9e42ab5269be7efb0acf9122348a2fb4313a4052ba9a2c0  after/staged-comments-count-on-platform-phone-dark.png
62a3a00081153d908ec225773bb6091a360b26679f8e7524d174b4abafebbe6d  after/staged-comments-count-on-platform-phone-light.png
cc6acb42303befae4ccae14eae96323d5bfef767a33f8035693da7f932a030c2  after/staged-comments-moderator-count-desktop-dark.png
d20187a264fc51e087dfc0852c0acca59bba5e14b837950eda7ec0e1d7b0e71c  after/staged-comments-moderator-count-desktop-light.png
5edbb97d39642a214559f6306e911e67ac9019433d3f7aa8bb831fe75240cd53  after/staged-comments-moderator-count-phone-dark.png
46badea04b01adc6d2f5d807f9631cca63a3ab90430d91c784d59c5bc6c01ea4  after/staged-comments-moderator-count-phone-light.png
65cabee44fd114ddd788a724ba26747e37158fa0492c6ae16d8bb6fd8f691b04  after/staged-comments-not-known-desktop-dark.png
631ecfdbf5fbaf31a0af371b47dbc3363a21cbc3d7bc5884179230484982c8e4  after/staged-comments-not-known-desktop-light.png
9df2387bc8f733c13e305d2175a2b0707ed275b892ad7b04fb6fbe881f92ca4e  after/staged-comments-not-known-phone-dark.png
e5b627b28c7404ffaa19a865eb52f01cc955d239734aba8daccbc509aca83259  after/staged-comments-not-known-phone-light.png
b0dbd323dc1aa5fe8cef229c274461824d9d99487516aa45bc61205002a4d0ac  after/staged-comments-visitor-waiting-desktop-dark.png
4e20ab4a83eb84f9bd533649fb9ff59569b860a8812d2511aa34a92855b027cd  after/staged-comments-visitor-waiting-desktop-light.png
7b5be3db2b018df6bcbdcc494af2dbde0597c89e51e3fad939ae741ebb21718d  after/staged-comments-visitor-waiting-phone-dark.png
23f5118347a73b935d8a726aaf9319f5e54dab50cce87d9b247d34590ce37c78  after/staged-comments-visitor-waiting-phone-light.png
87b909d66925125dc4ec8bb627da97f06252da921b0613f772b97b787aa45a2a  after/staged-dialog-answered-desktop-dark.png
59433190d73bc09d197065ce430c38a12393c9faacb9ec3c0c3ac25dcddedd6d  after/staged-dialog-answered-desktop-light.png
dfd8718678e4c067770660a7b2d836726b5a6c65c7265d8cf9ce791331d93230  after/staged-dialog-answered-phone-dark.png
23170b51a7275fb96db2d64534b63761d4f254b3012fef032ccae3367af8d2b0  after/staged-dialog-answered-phone-light.png
50c8e758e9522eda627278606d17fb5d290cbd381185a5d17728abcc0c674082  after/staged-dialog-code-desktop-dark.png
f5f11ce35f2cb0c8c1dac43645ed451b4df7f01b5725323b8d6e2ae69b5760d3  after/staged-dialog-code-desktop-light.png
f94d4058f2db46dc3692e09529641baf3c0c44d5c2b8244491dac3975705c519  after/staged-dialog-code-phone-dark.png
317f5028977ba1694c176e40dbeac3f6a19687accfca5ebcadd6742829aa6583  after/staged-dialog-code-phone-light.png
8987d9e5d20c90f2d76558498c1535b71c05e95ffab00d0019a787d945d57acd  after/staged-dialog-not-known-desktop-dark.png
84e9bc9868d43dcba48127d3ea3dd928d96294a87a70c6d0d8a0576b56ce431c  after/staged-dialog-not-known-desktop-light.png
7f532e95d6adfc5db6ed09603db437c56d34057a6a808755e8e575f6e1bdf082  after/staged-dialog-not-known-phone-dark.png
b92dd60663ef66647197f6b0cfdcf05bfe4b2eda25394ed8c3646044fcf5a9f2  after/staged-dialog-not-known-phone-light.png
8bfe35dbd1d5e968e3326046a79b897b0674bc4f70d8c3ef6d26278a3db030a4  after/staged-dialog-reply-hidden-parent-desktop-dark.png
41b5776451b58452582d62e492e042447c2d008ed136a0ccfa92ba04ee284906  after/staged-dialog-reply-hidden-parent-desktop-light.png
49582b81ebeb531850ab2b22232f4ea217c6b8439757503bcfbf45bcdd39903b  after/staged-dialog-reply-hidden-parent-phone-dark.png
2db8353c7b64c54884390888fe8da40c1c268ed29084f7c96e9f5b5ed33dfc16  after/staged-dialog-reply-hidden-parent-phone-light.png
1158002816169987717c1b96d559ab0b4bcacddb65108da6fb989cdc8accc422  after/staged-dialog-review-comment-desktop-dark.png
d67f4763ea0e814e7fddf86f0ecd799ec8ddeccf0d2a0ff0524a3bac5e779b28  after/staged-dialog-review-comment-desktop-light.png
71566eb7f7f0a4b9d1f0e08d928db48b922127297cf24dc4965ad2756a7b2dd9  after/staged-dialog-review-comment-phone-dark.png
37efbe17c0536d6ff3bcdeaf63eef9f7dc1a0da8544c47fce326c7141ea540c7  after/staged-dialog-review-comment-phone-light.png
703aa1d55f57dd2e8895a2e7a992fa78e5da3e2e1949a346b7cea0cfa92a2b13  after/staged-dialog-session-changed-desktop-dark.png
c7d1291dcdd0d706a11ab2d5f00b887510f37427319a994b31f3a15436d6000e  after/staged-dialog-session-changed-desktop-light.png
ba5a3a24ef7eda31575d4dacd2f7b651e910d906fe6a152f3b28b5dc5555b0cc  after/staged-dialog-session-changed-phone-dark.png
c5da2e4709b75f2365a1e2f31e60d1343c5ef6a8f4f54bd4d2038e4f6ecfde81  after/staged-dialog-session-changed-phone-light.png
818c6de76ee91fc46c7f3fb6bc328469aed3823af53fc4e03480324f2d762429  after/staged-dialog-show-outranked-desktop-dark.png
b17328d3e12482c8215247ba9e4748988abba60df72c899cde7987c628bfcf67  after/staged-dialog-show-outranked-desktop-light.png
a9d31cb656e651a0ad00bd7cbb87eaef3118cbbba8e6414aa20e5dda297de2a1  after/staged-dialog-show-outranked-phone-dark.png
93b3d0f91264188d5e459d91e046df424f104db18467837fd666f758f726220a  after/staged-dialog-show-outranked-phone-light.png
7317fb6979a098f6df08950b03e079e12351a357fcfba836983ef8923d04e972  after/staged-poll-missing-desktop-dark.png
27b445bdaaba9d141f934ab21c220e1fb55579b7c1bddfd48a466d7d1f067175  after/staged-poll-missing-desktop-light.png
2db5050c5d31ef2d33cb41b60d24c723e5efe99ebca3604010a6a216240e1b59  after/staged-poll-missing-phone-dark.png
262353e2e9722cb5fcaee1a7b18439b147564e1b27a5da4d985caaff272b843e  after/staged-poll-missing-phone-light.png
0ab7f21fd807084cc6f05bc998439c5da61bc8485435fee1a2c570767094431a  after/staged-poll-voted-newer-desktop-dark.png
b09fd1a337a7579b5a3f286d556dc8bf1e1a8add86474dd990f6a6b63f9e2285  after/staged-poll-voted-newer-desktop-light.png
8dba068d91d6da0340cd680d002185187a2301e14cc077ce2991d65e70727dca  after/staged-poll-voted-newer-phone-dark.png
649ba5832af56f5fb0c5821e57ca8c772f9988e236a674cfa7990d376d9fa608  after/staged-poll-voted-newer-phone-light.png
ac8f4e57bb25d7ea8dd7ce97c72d65282ca652f24ff0ac5e9c4dc5580e866a35  after/staged-widgets-not-loaded-desktop-dark.png
5fe8ef79e894f63c0c8aa77f47a681645812d9f0c4dfb6bd04ca38e45eca6d10  after/staged-widgets-not-loaded-desktop-light.png
21037823b25dc4c3cf0bcead0d7745c421a475f6851175a8fc924f82e8d1bd8e  after/staged-widgets-not-loaded-phone-dark.png
ccec8b1eeaed3ad4eacc3179d61195f4a2dc9dddf0d47d4594bff885efdad8e7  after/staged-widgets-not-loaded-phone-light.png
0b30a5bfc6f6d9846ebfd269b09844717a391ada9802b5154923c3490300758d  after/visitor-signin-answered-desktop-dark.png
0b30a5bfc6f6d9846ebfd269b09844717a391ada9802b5154923c3490300758d  after/visitor-signin-answered-desktop-light.png
77bcf11ece87238b0838f5d2177fd97a98d2ef68fb1904f28f3b33dc25db0477  after/visitor-signin-answered-phone-dark.png
77bcf11ece87238b0838f5d2177fd97a98d2ef68fb1904f28f3b33dc25db0477  after/visitor-signin-answered-phone-light.png
4abef36645d6385db1093d6590defb2ea6c3b43083fcccb31cec53f9489f252e  after/visitor-signin-code-desktop-dark.png
4abef36645d6385db1093d6590defb2ea6c3b43083fcccb31cec53f9489f252e  after/visitor-signin-code-desktop-light.png
b4156372648718ab237569a9f213b517bcd7e8e0d2e3d4c59394628068451156  after/visitor-signin-code-phone-dark.png
b4156372648718ab237569a9f213b517bcd7e8e0d2e3d4c59394628068451156  after/visitor-signin-code-phone-light.png
```
