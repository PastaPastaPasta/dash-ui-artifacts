# dash-sites PR 61: comments, polls and "Sign in with Dash" on a published site

| | Revision |
| --- | --- |
| `after/` | head `67953084a83dbf8b3a734a3f978e717c99f530ec` |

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
220ed8ec22ff3962f8ee99b54ba5b037f6ae4194ea2467023f933d8ea6443fe4  after/builder-after-other-browser-desktop-dark.png
9f1a2634deff5d63713c9068a58770c95cd7bc2ba7682cb7eace3d1afcd465c6  after/builder-after-other-browser-desktop-light.png
f37103d522ea813a1be81645c9e79f01fcb1af3ff95744ec54ba8d269ca550f0  after/builder-after-other-browser-phone-dark.png
76c372a87d0d5ca8e8f28eae9f73bc3677605c46bd042053c0dbb8f938507e2c  after/builder-after-other-browser-phone-light.png
9b6b678a91e373df11ffb0a87e32a7613dd73c635be2fb8e9d55843890f0f17b  after/builder-comment-settings-desktop-dark.png
a472d35b02f9f9b9cb817e5e76498dd7383dafe17768e9b2c3587034d0aa65ec  after/builder-comment-settings-desktop-light.png
c07164aa6bd398e3f1b4c4e4832e8780d72dc160fed90d6e62f4428645a9c5a3  after/builder-comment-settings-phone-dark.png
eeaba8a0136cedd333472d1270261206d0ae8eb290c468333ca523b2abea887b  after/builder-comment-settings-phone-light.png
9381a85b1a5aa1c324067316e18fd209f559a911d220708b1631002409389be7  after/builder-publish-cost-desktop-dark.png
463f354572cbff920ea74ea5ee902764977874732ea13667afc8665ba6c2b588  after/builder-publish-cost-desktop-light.png
52c18f47fc2d3514ea167075276c5006001f9ce67b43d35f9ac2973a68407898  after/builder-publish-cost-phone-dark.png
18a04c60ab684136eae1cb2573dbb3d65104b7961077e4ee3e6aab9dab9e05c5  after/builder-publish-cost-phone-light.png
0d32286a7f0d19c2846bf0c373fec9c3dd9b45f2071b7dd7e1e53c8bd89bed9b  after/builder-reopened-settings-desktop-dark.png
34a78b5bfbd47d7ffce10404fdbb044ed277d038c8b6f7c614d7647cd07f18f7  after/builder-reopened-settings-desktop-light.png
8ba49af1274633bb7216ceac3ba9c4ad00a4f70c8fdbb6a4b7874b5641067dae  after/builder-reopened-settings-phone-dark.png
3c4ba2c99070a8a18bcbfd8b5509b45bbb058802e03fd6cc50f678f4849c2aa5  after/builder-reopened-settings-phone-light.png
8856ca332aa1568878f959999dd8bc25058292f3f3ab773927160f2d50081853  after/dialog-approve-desktop-dark.png
8856ca332aa1568878f959999dd8bc25058292f3f3ab773927160f2d50081853  after/dialog-approve-desktop-light.png
39929f5094560f41a8ba4e06bc01135d1e281e4cfc0060fdf8f6aeeae5509556  after/dialog-approve-phone-dark.png
39929f5094560f41a8ba4e06bc01135d1e281e4cfc0060fdf8f6aeeae5509556  after/dialog-approve-phone-light.png
8fcb4d7bc64ab538b2f1fec774e51217ca5f7d71966c619a350eb1f0bafb326a  after/dialog-comment-desktop-dark.png
8fcb4d7bc64ab538b2f1fec774e51217ca5f7d71966c619a350eb1f0bafb326a  after/dialog-comment-desktop-light.png
8bd6e16a3960ebc8914c9df7c2b4819d758e0a41189605dfc9811691bdefcdcf  after/dialog-comment-phone-dark.png
8bd6e16a3960ebc8914c9df7c2b4819d758e0a41189605dfc9811691bdefcdcf  after/dialog-comment-phone-light.png
087ed0f91bbca79ce63e651d74679119791fd1b0048ddb0b2c732a15f917d584  after/dialog-delete-desktop-dark.png
087ed0f91bbca79ce63e651d74679119791fd1b0048ddb0b2c732a15f917d584  after/dialog-delete-desktop-light.png
55c1b2e1f8e74e502cfb289274ae3068d640bdb7cea4f23d63587e61deaddf09  after/dialog-delete-phone-dark.png
55c1b2e1f8e74e502cfb289274ae3068d640bdb7cea4f23d63587e61deaddf09  after/dialog-delete-phone-light.png
fdce2b2152bae475df067f3783418fb6612f92929549bcb9ebda419be08c01d0  after/dialog-hide-desktop-dark.png
fdce2b2152bae475df067f3783418fb6612f92929549bcb9ebda419be08c01d0  after/dialog-hide-desktop-light.png
003708294dfd1e6d38ceea18067b28a7712db736db0823a3d4a380f6da6d2f79  after/dialog-hide-phone-dark.png
003708294dfd1e6d38ceea18067b28a7712db736db0823a3d4a380f6da6d2f79  after/dialog-hide-phone-light.png
4ed2661ed5b85c23925324c3ff41e318634d418ec4602a76ff00042912cb243c  after/dialog-owner-hide-desktop-dark.png
4ed2661ed5b85c23925324c3ff41e318634d418ec4602a76ff00042912cb243c  after/dialog-owner-hide-desktop-light.png
2628acbde34b21be4a0747e39643f199101679bad320650a9406d8ab3c60930c  after/dialog-owner-hide-phone-dark.png
2628acbde34b21be4a0747e39643f199101679bad320650a9406d8ab3c60930c  after/dialog-owner-hide-phone-light.png
bef09ec4243c2108be1650f9bfe623f5cba742c8f308155cf82786cea4ab7386  after/dialog-reply-desktop-dark.png
bef09ec4243c2108be1650f9bfe623f5cba742c8f308155cf82786cea4ab7386  after/dialog-reply-desktop-light.png
8bfbca0515fb2754fc3e58e5affa75cdf64196e6684b6be93e92d18cbdc8b0c7  after/dialog-reply-phone-dark.png
8bfbca0515fb2754fc3e58e5affa75cdf64196e6684b6be93e92d18cbdc8b0c7  after/dialog-reply-phone-light.png
1b4924e68ea5fec930102af7ece51eb406dee4c0187dce21ea2e7e5e5e66ceb1  after/dialog-vote-desktop-dark.png
1b4924e68ea5fec930102af7ece51eb406dee4c0187dce21ea2e7e5e5e66ceb1  after/dialog-vote-desktop-light.png
c6c466f4b94b09889cd2541a486cfb8b894376889609ea06b30e1be5c5ef5deb  after/dialog-vote-phone-dark.png
c6c466f4b94b09889cd2541a486cfb8b894376889609ea06b30e1be5c5ef5deb  after/dialog-vote-phone-light.png
749af4f861be722d09c708c88e21e0ea3e1ba0d872e949e93680858375e99fa9  after/dialog-vote-refused-desktop-dark.png
749af4f861be722d09c708c88e21e0ea3e1ba0d872e949e93680858375e99fa9  after/dialog-vote-refused-desktop-light.png
bdf8f08e0945f2167860b39aa236bd55a1248be20f391ece5eac1da45a0e857c  after/dialog-vote-refused-phone-dark.png
bdf8f08e0945f2167860b39aa236bd55a1248be20f391ece5eac1da45a0e857c  after/dialog-vote-refused-phone-light.png
fd717fccc11bc989139ddf6d4eafcfabfa3f3e0f9b68ec394174c72c5824dea0  after/site-approved-desktop-dark.png
fd717fccc11bc989139ddf6d4eafcfabfa3f3e0f9b68ec394174c72c5824dea0  after/site-approved-desktop-light.png
5bd7c64aea19ba2b72e9d7ab7bdcb3f0757d40bedba39f0380348e72b810040e  after/site-approved-phone-dark.png
5bd7c64aea19ba2b72e9d7ab7bdcb3f0757d40bedba39f0380348e72b810040e  after/site-approved-phone-light.png
346c7abb74b498aab055779e90ab54000a8d11bdae095a72ece8799b375fe265  after/site-empty-desktop-dark.png
346c7abb74b498aab055779e90ab54000a8d11bdae095a72ece8799b375fe265  after/site-empty-desktop-light.png
718a3112c66eac0ffc0287ec37c727a2c89b2973625dfcc913efc3ed29354a1a  after/site-empty-phone-dark.png
718a3112c66eac0ffc0287ec37c727a2c89b2973625dfcc913efc3ed29354a1a  after/site-empty-phone-light.png
1cefec4836afbb15b7389b0cfa0b338fb021684e32ace1c95124d2ee52985e21  after/site-invited-not-invited-desktop-dark.png
1cefec4836afbb15b7389b0cfa0b338fb021684e32ace1c95124d2ee52985e21  after/site-invited-not-invited-desktop-light.png
127728315d7dcb68924b1382ffb66afd499ec7d5418424730553f24eb8305e7c  after/site-invited-not-invited-phone-dark.png
127728315d7dcb68924b1382ffb66afd499ec7d5418424730553f24eb8305e7c  after/site-invited-not-invited-phone-light.png
d15468109f28ea412b709abeeb6246ff82420c319764f7a52dbb28836e041522  after/site-invited-signed-out-desktop-dark.png
d15468109f28ea412b709abeeb6246ff82420c319764f7a52dbb28836e041522  after/site-invited-signed-out-desktop-light.png
f7f8f1b868cbe0d4dc680891f9783861ae70bbb0f2ffb200f3286a23767da3de  after/site-invited-signed-out-phone-dark.png
f7f8f1b868cbe0d4dc680891f9783861ae70bbb0f2ffb200f3286a23767da3de  after/site-invited-signed-out-phone-light.png
fef94c648e6a17c3caae2b53569a7a6606187cdb46f640dd519539377b19dae9  after/site-moderator-hidden-desktop-dark.png
fef94c648e6a17c3caae2b53569a7a6606187cdb46f640dd519539377b19dae9  after/site-moderator-hidden-desktop-light.png
48baceec3a51bb6c18675a55ebe464a69530c8f8342dd5795acdee2d387cb324  after/site-moderator-hidden-phone-dark.png
48baceec3a51bb6c18675a55ebe464a69530c8f8342dd5795acdee2d387cb324  after/site-moderator-hidden-phone-light.png
92239cf535b5561206512f6b82a113766f04cfce0f74b37882385444f162c21e  after/site-moderator-owner-hid-desktop-dark.png
92239cf535b5561206512f6b82a113766f04cfce0f74b37882385444f162c21e  after/site-moderator-owner-hid-desktop-light.png
a7abbbd3ea1eeac612c5d522cd7b59a1adeda71b46f7f3c2b2707bd5f7253e17  after/site-moderator-owner-hid-phone-dark.png
a7abbbd3ea1eeac612c5d522cd7b59a1adeda71b46f7f3c2b2707bd5f7253e17  after/site-moderator-owner-hid-phone-light.png
45570ee6fd9af278ef104aed1ca536b94a091b2ce99f114945c17ff0b91177e3  after/site-moderator-queue-desktop-dark.png
45570ee6fd9af278ef104aed1ca536b94a091b2ce99f114945c17ff0b91177e3  after/site-moderator-queue-desktop-light.png
86af4b50174c82e654fae03924bb12ab1cd769423ab1ff4c610b73a30b882149  after/site-moderator-queue-phone-dark.png
86af4b50174c82e654fae03924bb12ab1cd769423ab1ff4c610b73a30b882149  after/site-moderator-queue-phone-light.png
517a5dae6e5f82d0962e9fe59c29ef2a886645732c8d21b90583a9f7351a4d7b  after/site-show-more-after-hide-desktop-dark.png
517a5dae6e5f82d0962e9fe59c29ef2a886645732c8d21b90583a9f7351a4d7b  after/site-show-more-after-hide-desktop-light.png
3d523d25768c48fdd45baab3a36d6916c3015c041dc7f4bbcc191fbd4015e86f  after/site-show-more-after-hide-phone-dark.png
3d523d25768c48fdd45baab3a36d6916c3015c041dc7f4bbcc191fbd4015e86f  after/site-show-more-after-hide-phone-light.png
34adf1ce83fb9f55d32f04d1d68ae26d487d438f843574e316a80748bee4b53a  after/site-signed-out-desktop-dark.png
efa4226d6b946fc352912a53e0339f5535ae95ac55392e5459feb6543f087911  after/site-signed-out-desktop-light.png
bf474a93db3abd40bec4ec2db0d197df096f53bb671d73ee7f14c5eea3f40b1f  after/site-signed-out-phone-dark.png
bf474a93db3abd40bec4ec2db0d197df096f53bb671d73ee7f14c5eea3f40b1f  after/site-signed-out-phone-light.png
f48cf3b629cfe6e399f4e6b3051fc07e3cdcf6641aa11470ea59285032f2d740  after/site-visitor-waiting-desktop-dark.png
f48cf3b629cfe6e399f4e6b3051fc07e3cdcf6641aa11470ea59285032f2d740  after/site-visitor-waiting-desktop-light.png
23e5598f3190d6d642422a1344bca7b9e304577cc1d8c58e1e92c2db48e2a8f7  after/site-visitor-waiting-phone-dark.png
23e5598f3190d6d642422a1344bca7b9e304577cc1d8c58e1e92c2db48e2a8f7  after/site-visitor-waiting-phone-light.png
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
457b6fd3e75f19999b5d8aaf3266c1a55015083ee2d3416f8a0d56572e5133dc  after/visitor-signin-answered-desktop-dark.png
457b6fd3e75f19999b5d8aaf3266c1a55015083ee2d3416f8a0d56572e5133dc  after/visitor-signin-answered-desktop-light.png
66bea5cd954ecf8f0e71ddeba142a23c377880daf5c7cc79b89d2eb5d92e6e62  after/visitor-signin-answered-phone-dark.png
66bea5cd954ecf8f0e71ddeba142a23c377880daf5c7cc79b89d2eb5d92e6e62  after/visitor-signin-answered-phone-light.png
a950fb9af86f6bd2f2a406453745d2463eebd53add31b0da259b6e1501c6f116  after/visitor-signin-code-desktop-dark.png
a950fb9af86f6bd2f2a406453745d2463eebd53add31b0da259b6e1501c6f116  after/visitor-signin-code-desktop-light.png
53f79001251f5c87bde59d3f47e1f2a6a92848f6f7c4be80e1d744987b1b2d24  after/visitor-signin-code-phone-dark.png
53f79001251f5c87bde59d3f47e1f2a6a92848f6f7c4be80e1d744987b1b2d24  after/visitor-signin-code-phone-light.png
```
