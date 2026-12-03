# dash-sites PR 61: comments, polls and "Sign in with Dash" on a published site

| | Revision |
| --- | --- |
| `after/` | head `c82ea918dd4e0c5539f7c308c4754fa59ecd97d9` |

There is no `before/`: none of these screens existed.

Every file was captured by one run of `node e2e/social-widgets.mjs` on testnet, in headless Chromium, with the testnet builder built from this revision, a local copy of the shell, and the write site published from this revision at `widgets-test-2612.dash`. Desktop is 1440x900 and phone is 390x844, both at 2x. The wallet is the scripted one of the test. The site is the Community template in its Night look, which is dark in both colour schemes. The names shown (`p2p.dash`, `social-demo-2612.dash`) are test names on testnet, and the comments are the test's own text from this and earlier runs.

| File | What it shows |
| --- | --- |
| `editor-blocks-*` | the editor with a poll selected: sample bars on the canvas, the poll's fields, and the price with its new poll |
| `builder-two-keys-desktop-light.png` | the builder saying why DashPay will ask for two keys when the site has a poll |
| `site-empty-phone-light.png` | the published site before anyone signed in: the poll with no votes, and the comments |
| `site-loaded-*` | the published site, signed in, after posting a comment and a reply |
| `site-owner-desktop-light.png` | the site as its owner sees it: Hide and Mute on each comment, and a hidden comment with "Show again" |
| `write-signin-*` | the write site asking the wallet for one limited key |
| `write-answered-desktop-dark.png` | "your wallet answered as": the name, the identity and the key's limits, before the key is kept |
| `write-review-signin-phone-light.png` | telling a page your Dash name |
| `write-review-comment-*` | reviewing a comment before it is written: who asked, the site, the thread, the text and the name |
| `write-review-vote-phone-light.png` | reviewing a vote |
| `write-review-refused-desktop-light.png` | a second vote refused before anything is paid |
| `write-review-hide-desktop-dark.png` | the site's owner reviewing a hide |
| `write-home-phone-dark.png` | the write site opened by itself |

SHA-256:

```
a8fb07b3da5bfe9662a2e2d53bf8fc9c9922c0ee0fc6231491337b3db80dbc67  after/builder-two-keys-desktop-light.png
782c598429ca0c7e2dd7234d85aa6a9730290614e0532e6e3ab368508ff678ab  after/editor-blocks-desktop-dark.png
bd38f2744008a2bbeb1f4d1a62442e5d106f219cc9e3ea2e671ad116ffb7a0ae  after/editor-blocks-desktop-light.png
53b6e2c440e04cfe3db3217eca99ac112a2e4e0bcf10d01f8971b563e9452e81  after/editor-blocks-phone-dark.png
3f6e19add62c18f425f820858013890527a3e188eb2dcff9737b5c0e465b2b4a  after/editor-blocks-phone-light.png
6278307b5eeb19d994bde695c4f9cee0a4979f2f6529d451f9b667f347b4e996  after/site-empty-phone-light.png
ffd410cc15c03df4b9aa53b32b392706c2988faf3358ecb8d08ec0525c1e8856  after/site-loaded-desktop-light.png
79c03957497b599f8235832e9d29b84385d4a7073b6405225f9586aa36c49677  after/site-loaded-phone-dark.png
4e3af3f70b7c787f7e96c0486358faa05c348ca15902272b1dd044a8b7b92237  after/site-owner-desktop-light.png
f9decfb3b0119b70d796dd62fc710a3b884fe46ae979116c5e479ca9d78333f2  after/write-answered-desktop-dark.png
4a521db63de2d3072ec57e309007c5b1e148888c59b4190749cd64ffef75c9f3  after/write-home-phone-dark.png
6f61450733ac29cfd9000e2f158855ee4559ef0fd9be49421588ac3be4ed458a  after/write-review-comment-desktop-dark.png
68bc70eaf154b8e4bfd16e5148bce372ca3d7635f68e6fef2e2496876e6c45e4  after/write-review-comment-desktop-light.png
dae2d7d60e8ced2d60ac221091f03f06a558f75dcf969d94d9f8ac0512317e24  after/write-review-comment-phone-dark.png
f4d0f0ccac712acea6cb45a670af39fd7db7832f10183bd20b02f14b3b407ee5  after/write-review-comment-phone-light.png
ea05d16ce45bff4cbf9271343618375f77cfb0a93faaac35ace10bcd66be5862  after/write-review-hide-desktop-dark.png
9453f43f3435fb33c1c3ff472d63239ebe3954da68cf81171bf9c30af51ce07a  after/write-review-refused-desktop-light.png
34c7aa40259fce8f499dc8d98f8fcc6df25a9c43ea7827766f8671be9384632c  after/write-review-signin-phone-light.png
83fccfebcc17242765c41a1dceeda7b7eae1dbd4d83155528c56443c97be5295  after/write-review-vote-phone-light.png
aa6dea1d9855c405e82f94a1780c26ae6a04a71ddb36fd82a8ffcf105149ee73  after/write-signin-desktop-light.png
f92da20a14313ed09c6aba716a20708f923cc7064639553d7ee3b36d9ce3477f  after/write-signin-phone-dark.png
```
