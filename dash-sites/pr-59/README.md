# dash-sites PR 59: the builder makes whole sites

| | Revision |
| --- | --- |
| `before/` | base `fbbcb40c56e1c6305224e37b6e4bbbfc2b04ac66` |
| `after/` | head `e2709f149225e0e1018d60e1981c8a52ca8212a0` |

Both are the builder built with `NETWORK=mainnet GATEWAY_DOMAIN=dash.site`, served locally and captured in headless Chromium with empty browser storage and nobody signed in. Desktop is 1440x900 and phone is 390x844, both at 2x. The "after" editor shots start from the Journal template, whose text and names are invented.

| File | What it shows |
| --- | --- |
| `1-start-*` | the page as it opens: before, sign-in first and an empty preview; after, the template gallery first |
| `2-editor-*` | the block editor: before, one page and 8 blocks; after, a site with pages and posts, 27 blocks in groups |
| `after/3-template-desktop-light.png` | a template opened to look through before choosing it |
| `after/4-pages-desktop-light.png` | the pages and posts menu |
| `after/5-design-desktop-dark.png` | the design panel: look, accent colour, type, site name and menu |
| `after/6-preview-phone-light.png` | the whole-site preview at phone width |
| `after/7-site-desktop-light.png` | the published home page of the Journal template |
| `after/8-import-*` | "Upload or import": a folder, or an address to fetch a site from |

SHA-256:

```
af195f191b05772c051cf20d3910bcb53855d05a43ae65a0763e3527f7f2b39f  before/1-start-desktop-light.png
4b4f7628d99ebf5dc4e10a5d9f417f2b91da1326e635dbe1363c437995f291e0  before/1-start-phone-dark.png
ae647363e951a7af486dcbca1a5d39062fb8e3d03b8c12657df46d3f7f3b1cd3  before/2-editor-desktop-light.png
437bb6bfce663845b244879e7c97fbdbd50590365280d377dc17829c597eadb0  before/2-editor-phone-dark.png
e629ef6a71ac5fda0f7697f981fe0536d8671cf4252b666cac8627d65cede1d0  after/1-start-desktop-dark.png
fedcab4c4ee9de94be353526e2b4b15cb87f7acff811d396a855e9f2a4015592  after/1-start-desktop-light.png
06118f750427e563ed0310c5be2016f222243edc8118af3435b5e510c8f77d20  after/1-start-phone-dark.png
4b0eb44c0cc64d636f5a6768178a8897391d56450fd14d81ecdc86805ec17c46  after/1-start-phone-light.png
52c51c809b356c1f4dcaa5a14a10f49b7cc832dafd1b0b7fccc9397daf02e319  after/2-editor-desktop-dark.png
30b67349572b2b8616f4edd954e1ca64912ac6aa5b55498a35d377074ffb6aea  after/2-editor-desktop-light.png
b673d7bb515cbf523a0588d0cd08916dad34b090e050e6b0693a76baa06cce43  after/2-editor-phone-dark.png
a0958faed8a40db129242148f464e7ae9182a8b2bdc1413f0e40a013a9b3a883  after/2-editor-phone-light.png
14d14a5b6a1f55dca56ac9bae6281a2e2d0aed12f68397050108ac859a6a799d  after/3-template-desktop-light.png
e25e3e560e90b42be794998d10afee0590c95985456fee7a6d29987cdee9c686  after/4-pages-desktop-light.png
3a0d7d3021bfe8a7337101c5ad2756d343677d6e3b1409cdf9be5a070ecd0879  after/5-design-desktop-dark.png
1723521198880bdad211b90dcfa861c19e6c6c85aaf84a37b5462b9f5f0f11ac  after/6-preview-phone-light.png
42b5ac105da069da4c76e16a40c904e641690ae43e3e6e697dbf351e7ee3eaf4  after/7-site-desktop-light.png
2e729c521368d23f8d381b617a8db50f6c4a28b2083aa551400801df737957bd  after/8-import-desktop-light.png
bb2315b1ac4a58866faba23b043fd51de2ea615c42b1511d79066b0428751568  after/8-import-phone-dark.png
```
