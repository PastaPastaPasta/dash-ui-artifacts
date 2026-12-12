# DashPay Desktop — PR 2205

Base `6bd2a271425d7c012543914685222dd8b5bbedec` (`before/`); feature `324f182d4b97c459628a8f09c7dd44b73b2ce687` (`after/`). Pinned Playwright Chromium fixture, 1280×820, English, light and dark. Panel crops with the fixture phrase grid masked during capture. No real wallet or clipboard data.

| Filename | Fixture and state |
| --- | --- |
| create-{theme}-words | no-wallet, generated words, before and after |
| reveal-{theme}-words | funded, revealed words, before and after |
| {flow}-{theme}-warning | Clipboard warning after the first click; no clipboard write yet |
| {flow}-{theme}-copied | Successful copy, with a reminder to clear the clipboard and history |
| {flow}-{theme}-denied | Clipboard refusal, simulated by rejecting writeText |
| copy.gif | Frame sequence of the light Create flow on the feature revision |
