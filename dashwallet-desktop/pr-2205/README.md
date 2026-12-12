# DashPay Desktop — PR 2205

Base `16f0bd9a7d9dddb31086c6d66588c6c848cfb25d` (`before/`); feature `8b2bb42d79cc134ee30f7f6d1aca616bae20c97e` (`after/`). Pinned Playwright Chromium fixture, 1280×820, English, light and dark. Panel crops with the fixture phrase grid masked during capture. No real wallet or clipboard data.

| Filename | Fixture and state |
| --- | --- |
| create-{theme}-words | no-wallet, generated words, before and after |
| reveal-{theme}-words | funded, revealed words, before and after |
| {flow}-{theme}-warning | Clipboard warning after the first click; no clipboard write yet |
| {flow}-{theme}-copied | Successful copy, with a reminder to clear the clipboard and history |
| {flow}-{theme}-denied | Clipboard refusal, simulated by rejecting writeText |
| copy.gif | Frame sequence of the light Create flow on the feature revision |
