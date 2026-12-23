# dash-sites: Copy request button

- Before: main `ccc5567157d1a8bd47acc808d1c9fc6fc346de08`
- After: `75ca2d896358e236dc6b1bd80d69d776eec268aa`

Mainnet `/new` build (`SITE=1 NETWORK=mainnet`) in headless Chromium at 2x, 1280x900 and 390x844, light and dark. Each capture starts its own sign-in request, so the QR codes differ. No wallet answered any of them, and their keys existed only in the closed browser pages. `desktop-dark-refused` simulates a browser that rejects the clipboard write.
