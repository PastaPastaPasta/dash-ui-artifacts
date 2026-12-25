# dashpay/platform#7677: DashPay contact requests on protocol version 16

Kotlin example app on an Android API emulator, against a local network at protocol version 16.
Both builds ran on the same device, with the same app data and identities.

- **Before:** base commit `2d6ee43f245ea82b4ea8dd3c49c9ee07eb352b5b`.
- **After:** the pull request's changes on that same base. Head `f5dd445687b547f4730b20146667ee7d994deb22` is the same change rebased over one more upstream commit (#7533).
- **Sender:** `8y2VHdkkYyg5uVsMTZHg8j7D1uSKdY3T3wT5mNp5syQg` (`765c0414e956…`).
- **Recipient:** `GRGcz99GyKTycsPz9VFuWKKRzFcS4yd2R2526HEFdcmS` (`e516e7c7eb06…`).
- **iOS:** not captured.

| Before: the send is refused | After: Add Contact |
|---|---|
| <img src="before/1-send-refused.png" width="300"> | <img src="after/1-send.png" width="300"> |

| After: sender, request pending | After: recipient, request received | After: recipient, contact added |
|---|---|---|
| <img src="after/2-outgoing.png" width="300"> | <img src="after/3-incoming.png" width="300"> | <img src="after/4-contacts.png" width="300"> |
