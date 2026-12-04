# dash-sites PR 61: comments, polls and "Sign in with Dash" on a published site

| | Revision |
| --- | --- |
| `after/` | head `3c7cb77eeb1df7041edd3d9fc384fa522c8d0939` |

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
| `staged-dialog-stopped-after-sending-*` | a write stopped after something was already sent: the outcome is unknown, not "nothing written" |
| `staged-poll-voted-newer-*`, `staged-poll-missing-*` | a poll after voting, and a poll Dash Platform does not hold |
| `staged-widgets-not-loaded-*` | the three blocks when their script did not load |

SHA-256:

```
1272c6276f3c2f077908e5522bd4db5568f384b7172736e1231d3f68455bf6aa  after/builder-after-other-browser-desktop-dark.png
e10f4fa8d81b39797661fddc2ccaf5408f66994a04a1468477433bd7d110054e  after/builder-after-other-browser-desktop-light.png
53a0d83e41a5227bb4ce9837c9dad18effe18c884b0876256197935f5a401e87  after/builder-after-other-browser-phone-dark.png
2332d5de55bf4bb090e929f88482fa753c331d2f904fa041af15c4a3f3d1f565  after/builder-after-other-browser-phone-light.png
28f503d0a3c9fee7c6549d357337165a040d85f4c240a8fa7269f473c9e10f99  after/builder-comment-settings-desktop-dark.png
9fec3bb6e58a88ddb92f2e20a727d65fe742e7477853856784e302c5982ddd09  after/builder-comment-settings-desktop-light.png
92cae582ea1dd00ccd80a17cc838dfe27de50e6d9227637e1f1bcb138a675942  after/builder-comment-settings-phone-dark.png
a73ca4861fb9b27abd07667bc2779b8311b467a4f5eeb48b4f9c8dfcb1a083a3  after/builder-comment-settings-phone-light.png
88faa0294ac6f8c0d8987e978ce16e3d32ce10bfa41565bf4d0f555c0d68fb46  after/builder-publish-cost-desktop-dark.png
5e27ede783598006c8dedfd61fc7c150592c2cb7a4605a921e66f389aa60e9a2  after/builder-publish-cost-desktop-light.png
c929351c74ca021b31662914e339c15920e257886fdb6b73a4f7fa36f3d9a443  after/builder-publish-cost-phone-dark.png
274881f7dad2f1f0e9fa6cfb210fc88edcbaa39a1d32147b430259c64adbf8cd  after/builder-publish-cost-phone-light.png
6faadb97791ea7334b9413e1e4ddac13b4af0557b4132454d94ed87ad0ef95a1  after/builder-reopened-settings-desktop-dark.png
444035c9322e17fed49f273dcf706b47ec885dd5304cf666b6f1119e573170ff  after/builder-reopened-settings-desktop-light.png
0c8cc0e0730bb20cca053c7941d4152dcd91258cc7fb47bd0165e71e5aae71ed  after/builder-reopened-settings-phone-dark.png
7abb7f457bb70e001b765a481201953415154ca4cce4988c38a0466d901e7013  after/builder-reopened-settings-phone-light.png
5079bfec8f954956ed5973b1544aec8a44363c620e5fa323790fd4acdf5bbe70  after/dialog-approve-desktop-dark.png
5079bfec8f954956ed5973b1544aec8a44363c620e5fa323790fd4acdf5bbe70  after/dialog-approve-desktop-light.png
9c9e6240d78e31a16c6411e7f5af4c4982eb9b6a5b1829a17899845e23c3f53d  after/dialog-approve-phone-dark.png
9c9e6240d78e31a16c6411e7f5af4c4982eb9b6a5b1829a17899845e23c3f53d  after/dialog-approve-phone-light.png
f804e1c0d83e47d6dea015fb29cf5138975bae769d60b4c493c3f669d1dd4959  after/dialog-comment-desktop-dark.png
f804e1c0d83e47d6dea015fb29cf5138975bae769d60b4c493c3f669d1dd4959  after/dialog-comment-desktop-light.png
102629c405f7c2a08b6794087b41ab3b6fadea2ad21056b3c53e0844f65aff3c  after/dialog-comment-phone-dark.png
102629c405f7c2a08b6794087b41ab3b6fadea2ad21056b3c53e0844f65aff3c  after/dialog-comment-phone-light.png
7a9e5c35da6a6daf3730889a12c840e0083fbb90af434303f1f2acde831669ec  after/dialog-delete-desktop-dark.png
7a9e5c35da6a6daf3730889a12c840e0083fbb90af434303f1f2acde831669ec  after/dialog-delete-desktop-light.png
130a2a7228d6ba54638c39634074b5ac636c2d9e38e96116c633b471fe7c400e  after/dialog-delete-phone-dark.png
130a2a7228d6ba54638c39634074b5ac636c2d9e38e96116c633b471fe7c400e  after/dialog-delete-phone-light.png
37c31b560635b97c1f0170540969896f878c5e6e20eebfb4617a268ea08c2614  after/dialog-hide-desktop-dark.png
37c31b560635b97c1f0170540969896f878c5e6e20eebfb4617a268ea08c2614  after/dialog-hide-desktop-light.png
e2b39ab548d5b14278cfa765f13503c1253fc03b1c6fac2c7bbbbaa57cf663ba  after/dialog-hide-phone-dark.png
e2b39ab548d5b14278cfa765f13503c1253fc03b1c6fac2c7bbbbaa57cf663ba  after/dialog-hide-phone-light.png
d7bbda3c55dcf713274b21110ed00588d1d9ba25cd557cdcfcf803c5e3e4ccb4  after/dialog-owner-hide-desktop-dark.png
d7bbda3c55dcf713274b21110ed00588d1d9ba25cd557cdcfcf803c5e3e4ccb4  after/dialog-owner-hide-desktop-light.png
f7c90781f0de1ba1150e85f29e1c4d6765671ec35d5dfa1f1aec6f7695604158  after/dialog-owner-hide-phone-dark.png
f7c90781f0de1ba1150e85f29e1c4d6765671ec35d5dfa1f1aec6f7695604158  after/dialog-owner-hide-phone-light.png
43b433a3b6e1427f5d59a66163cc89c0500972d9a8a407abb4ecfb1cdcf3a14c  after/dialog-reply-desktop-dark.png
43b433a3b6e1427f5d59a66163cc89c0500972d9a8a407abb4ecfb1cdcf3a14c  after/dialog-reply-desktop-light.png
69775bb1755b6a220963945acdab3dd07bab1c5007c34cb3d9179eabc1dd8997  after/dialog-reply-phone-dark.png
69775bb1755b6a220963945acdab3dd07bab1c5007c34cb3d9179eabc1dd8997  after/dialog-reply-phone-light.png
0ac322b0c96cd05cc43834c34f35ce98af40153594fd07c1c2067426909a5343  after/dialog-vote-desktop-dark.png
0ac322b0c96cd05cc43834c34f35ce98af40153594fd07c1c2067426909a5343  after/dialog-vote-desktop-light.png
1886bd2bbaaea28019be61497e232b667056d014ac40d1921d0659eb69c83de3  after/dialog-vote-phone-dark.png
1886bd2bbaaea28019be61497e232b667056d014ac40d1921d0659eb69c83de3  after/dialog-vote-phone-light.png
20536d3e68414d660546c5bc90babf0f22667e9803531e837bca62909f217908  after/dialog-vote-refused-desktop-dark.png
20536d3e68414d660546c5bc90babf0f22667e9803531e837bca62909f217908  after/dialog-vote-refused-desktop-light.png
9cd0e53c34690278c94cfbbe5841cf3af75d272e4dc5afb2c01a6fcaf3cf141a  after/dialog-vote-refused-phone-dark.png
9cd0e53c34690278c94cfbbe5841cf3af75d272e4dc5afb2c01a6fcaf3cf141a  after/dialog-vote-refused-phone-light.png
f495595782b4883b9d3edafbda141a3cb1d4beb85a31ff710103b0774d56c147  after/site-approved-desktop-dark.png
f495595782b4883b9d3edafbda141a3cb1d4beb85a31ff710103b0774d56c147  after/site-approved-desktop-light.png
cb48ca3b56be17b5fe913bb01258589f189fa36d7092bf7248591e48e4a420ed  after/site-approved-phone-dark.png
cb48ca3b56be17b5fe913bb01258589f189fa36d7092bf7248591e48e4a420ed  after/site-approved-phone-light.png
97caa7f9644fdaa757cc290cc6a6f4f289ef98686256a191bf5daf63cc72a4dd  after/site-empty-desktop-dark.png
97caa7f9644fdaa757cc290cc6a6f4f289ef98686256a191bf5daf63cc72a4dd  after/site-empty-desktop-light.png
dc68078ae441aabb98cea21d78dd0c0aac994126b4c3879d7ca762fba6dc6212  after/site-empty-phone-dark.png
dc68078ae441aabb98cea21d78dd0c0aac994126b4c3879d7ca762fba6dc6212  after/site-empty-phone-light.png
6f3afb9a9712955f2e83c9147f374cb59ab59a0b18eff4db03fa9cc45445a63b  after/site-invited-not-invited-desktop-dark.png
334740c542c8f96b348a6846709f03c94b858f1218f29ec81bdf041a21b20ad1  after/site-invited-not-invited-desktop-light.png
43f44fc6fb3bff3c321c4b5ef3a40f8b234de9c38befaec0285d4fb34911556a  after/site-invited-not-invited-phone-dark.png
43f44fc6fb3bff3c321c4b5ef3a40f8b234de9c38befaec0285d4fb34911556a  after/site-invited-not-invited-phone-light.png
0cc935c5418d211596bafd7b7c439235211b83046cc5b93393d124721e851c81  after/site-invited-signed-out-desktop-dark.png
0cc935c5418d211596bafd7b7c439235211b83046cc5b93393d124721e851c81  after/site-invited-signed-out-desktop-light.png
56338ef8ab89217863ea0d7bebd80011a541700e83d2af7fbdc618b0d9b916bf  after/site-invited-signed-out-phone-dark.png
56338ef8ab89217863ea0d7bebd80011a541700e83d2af7fbdc618b0d9b916bf  after/site-invited-signed-out-phone-light.png
4fa3de4d784ea0b36f2f915f2320235868c8ac127a35413d5d70b4ed6f976e7e  after/site-moderator-hidden-desktop-dark.png
4fa3de4d784ea0b36f2f915f2320235868c8ac127a35413d5d70b4ed6f976e7e  after/site-moderator-hidden-desktop-light.png
43f70a197e78e653acc75a43a924fde7d81e213b2e5d7c1400b6a79c92a15411  after/site-moderator-hidden-phone-dark.png
43f70a197e78e653acc75a43a924fde7d81e213b2e5d7c1400b6a79c92a15411  after/site-moderator-hidden-phone-light.png
272d5060e80bc252303b32d79445371bdb50709bc66be50551060a88262d6cbe  after/site-moderator-owner-hid-desktop-dark.png
272d5060e80bc252303b32d79445371bdb50709bc66be50551060a88262d6cbe  after/site-moderator-owner-hid-desktop-light.png
331ef7b07ca84aee1bbbdc941bfca6fbc9533a45c60004d42dcf67be646406f8  after/site-moderator-owner-hid-phone-dark.png
331ef7b07ca84aee1bbbdc941bfca6fbc9533a45c60004d42dcf67be646406f8  after/site-moderator-owner-hid-phone-light.png
5b6336e358ff3c91006866dedafd7b3746ef59ef39b24829e40ac1f007c9863a  after/site-moderator-queue-desktop-dark.png
5b6336e358ff3c91006866dedafd7b3746ef59ef39b24829e40ac1f007c9863a  after/site-moderator-queue-desktop-light.png
e0dcf1eb18b78f447fd743bb310ddefb5260817e32e0b99d16fa4742f73cd08a  after/site-moderator-queue-phone-dark.png
e0dcf1eb18b78f447fd743bb310ddefb5260817e32e0b99d16fa4742f73cd08a  after/site-moderator-queue-phone-light.png
dd93d953f90bd0557efa222a170c855a3aa1debd04e6ec3ca65cc2677dbf11a0  after/site-show-more-after-hide-desktop-dark.png
dd93d953f90bd0557efa222a170c855a3aa1debd04e6ec3ca65cc2677dbf11a0  after/site-show-more-after-hide-desktop-light.png
38048b2297481675d7cc4d719107df018f5cd0309628da10cd4f11e1434c1e56  after/site-show-more-after-hide-phone-dark.png
38048b2297481675d7cc4d719107df018f5cd0309628da10cd4f11e1434c1e56  after/site-show-more-after-hide-phone-light.png
7fda28ff30756ce9d7840340844a2be7d271a51bb97f2f945b3f9a363ee172aa  after/site-signed-out-desktop-dark.png
7fda28ff30756ce9d7840340844a2be7d271a51bb97f2f945b3f9a363ee172aa  after/site-signed-out-desktop-light.png
97ec17ce581c78e910403085a1c273bacdd0e422202a1db00c78574eae51eef1  after/site-signed-out-phone-dark.png
97ec17ce581c78e910403085a1c273bacdd0e422202a1db00c78574eae51eef1  after/site-signed-out-phone-light.png
14b9813362be3c69e68a762adfb37110c10eafd4879f0ce5169d90d8954a22fe  after/site-visitor-waiting-desktop-dark.png
14b9813362be3c69e68a762adfb37110c10eafd4879f0ce5169d90d8954a22fe  after/site-visitor-waiting-desktop-light.png
656dc17afe73081b5ab7921e0dffa28a9bd7ed75d83fb215c1d838f243cfbdcf  after/site-visitor-waiting-phone-dark.png
656dc17afe73081b5ab7921e0dffa28a9bd7ed75d83fb215c1d838f243cfbdcf  after/site-visitor-waiting-phone-light.png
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
70367308f89669346d3b1031dfb88813fbbeb803fbb3fe39e1dddd8f79fd17ed  after/staged-dialog-answered-phone-light.png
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
a9e8a8e88af11e9b850742f54487d99674a6ab9d95d2d9cfe63f1f9a76a12ff0  after/staged-dialog-stopped-after-sending-desktop-dark.png
6c0994032b1e962430d35a6d33cf328b93bcde2eee8c51f4a90630b8f74788c7  after/staged-dialog-stopped-after-sending-desktop-light.png
625d9d33329f8373bde3c6371455be8abe5b33b03edb828568279f2e80c9ee95  after/staged-dialog-stopped-after-sending-phone-dark.png
e329b969a1fce4b66cd42559d506e7ef3950bc1eb6362e5cca46b235eba1875d  after/staged-dialog-stopped-after-sending-phone-light.png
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
066232ebec56bd5622ebd049f774f551180005e1962e3908a11632520f1310ed  after/visitor-signin-answered-desktop-dark.png
066232ebec56bd5622ebd049f774f551180005e1962e3908a11632520f1310ed  after/visitor-signin-answered-desktop-light.png
d3ff9fbe736d32bbd28892cf8c326cd46669813c172ac5a9d9470a085133ce81  after/visitor-signin-answered-phone-dark.png
d3ff9fbe736d32bbd28892cf8c326cd46669813c172ac5a9d9470a085133ce81  after/visitor-signin-answered-phone-light.png
9b8acef695a86ee43653c47a02d3b92cc7d34afca5b59e0b8888b486a48a466a  after/visitor-signin-code-desktop-dark.png
9b8acef695a86ee43653c47a02d3b92cc7d34afca5b59e0b8888b486a48a466a  after/visitor-signin-code-desktop-light.png
c5665475d4573eba193938d9069f3f450560133b1991c708d7116f42911bd9d3  after/visitor-signin-code-phone-dark.png
9ac151d98e8ca45dcf32a83c37925cb6859faeb4133b1421ed0d8b42410cbf28  after/visitor-signin-code-phone-light.png
```
