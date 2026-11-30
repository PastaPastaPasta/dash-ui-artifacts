# dash-sites PR #54: extension store readiness, visual evidence

PR: https://github.com/PastaPastaPasta/dash-sites/pull/54 (base `a1c90cf07785bd894fa768757f07d7c70db2faca`, head `c6acb58`, merged as `1773383a0e2ad5adc9a39e0afc0bb3060c7159a6`).
Everything here is on Dash **mainnet**, in real Google Chrome 156 and real Firefox 161 (not Playwright's Chromium or Firefox builds).

## e2e-c6acb58/: the merged head

These were built from `c6acb58` (`npx tsc -b && node packages/extension/build.mjs`) and captured headless by `e2e/extension-browsers.mjs`, using fresh profiles and a 1280×800 window. Chrome loads the build through CDP `Extensions.loadUnpacked`; Firefox installs it as a temporary add-on over WebDriver BiDi. Each run passed 28/28 checks.

| File | State |
| --- | --- |
| `*-forg3-cold.png` | first open on a fresh profile; the chain was verified from the bundled checkpoint |
| `*-built4-warm.png`, `*-d4shhq-warm.png`, `*-forg3-warm.png` | warm opens with the stored chain |
| `*-built4-cold-after-forget.png` | after "Forget the verified chain" |
| `*-d4shhq-warm-after-restart.png` | after quitting the browser and relaunching on the same profile |
| `*-no-site.png` | p2p.dash: the name is registered and has no site |
| `*-popup.png`, `*-options.png` | the popup and the settings page, opened as tabs |

Firefox shows sites without their scripts, by design. That is why built4.dash's live fields are empty in Firefox.

Timings in seconds (cold / warm / cold after forget / warm after restart), Chrome: 2.5 / 0.3–0.8 / 2.3 / 0.8. Firefox: 2.9 / 0.0–0.8 / 1.9 / 2.3.

## headed/: toolbar, popup, permission prompt

These were captured in headed browsers on an X display, with the extension's button pinned and forg3.dash open:
- **Chrome dark:** `--force-dark-mode`.
- **Firefox dark:** the default theme with the system dark setting.
- **Firefox profile edit:** a userChrome.css hides the remote-control stripes in the URL bar.

**Provenance:** these came from a build of the branch's working tree just before commit `394ada0`. Its icons and manifest permissions are the same as at `c6acb58`: `git diff 394ada0 c6acb58 -- packages/extension/static/icons` is empty. Two things changed after it:
- The popup's "Open those searches as sites" went from a link to a button with the same look. The current popup is in `e2e-c6acb58/*-popup.png`.
- The popup grant now also turns the setting on.

`firefox-permissions-granted-from-popup.png` is the run that found that bug: the permissions were granted, but the setting stayed off. Commits `ff8f182` and `c6acb58` fix it.

| File | State |
| --- | --- |
| `chrome-light.png`, `chrome-dark.png`, `firefox-light.png`, `firefox-dark.png` | toolbars with the new icon, light and dark |
| `toolbar-icons-zoom.png` | the four toolbar icons, enlarged |
| `chrome-popup*.png`, `firefox-popup*.png` | the action popup, light and dark |
| `chrome-permission-prompt.png`, `firefox-permission-prompt.png` | the browser's prompt for the optional search permissions |
| `chrome-search-after-grant.png`, `firefox-search-after-grant.png` | `built4.dash` typed with no slash becomes a search and opens the verified site |

## store/

These are the listing icon and promo tiles from `store/chrome/` at `c6acb58`, plus the toolbar PNGs from `packages/extension/static/icons/`.
