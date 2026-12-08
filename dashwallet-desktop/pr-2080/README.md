# Gift-card checkout and Accounts

Before `21a6ee2ba4424770134a034a9fd5d64c042c8f0c`
After `10bc9c44d5179199ba6d7460493fc8a9c1735b2f`

Chromium in the Playwright 1.65.2 image, 1280 × 820, fixture backend only. Each flow started in a fresh browser context with the same fixture inputs. Error replies and a held response were injected at mock IPC. Fixture UI settings were re-enabled after reload. The wallet-reload images show selection in the toolbar, and the Rust tests verify vault session persistence.

## Bitrefill results during a simulated CTX catalog outage. The head offers Try again.

- [Before, light, `21a6ee2ba4424770134a034a9fd5d64c042c8f0c`](before/partial-catalog-light.png)
- [After, light, `10bc9c44d5179199ba6d7460493fc8a9c1735b2f`](after/partial-catalog-light.png)
- [Before, dark, `21a6ee2ba4424770134a034a9fd5d64c042c8f0c`](before/partial-catalog-dark.png)
- [After, dark, `10bc9c44d5179199ba6d7460493fc8a9c1735b2f`](after/partial-catalog-dark.png)

## Fixture Groceries offers CTX and Bitrefill in the merchant card and provider picker.

- [Before, light, `21a6ee2ba4424770134a034a9fd5d64c042c8f0c`](before/multiple-providers-light.png)
- [After, light, `10bc9c44d5179199ba6d7460493fc8a9c1735b2f`](after/multiple-providers-light.png)
- [Before, dark, `21a6ee2ba4424770134a034a9fd5d64c042c8f0c`](before/multiple-providers-dark.png)
- [After, dark, `10bc9c44d5179199ba6d7460493fc8a9c1735b2f`](after/multiple-providers-dark.png)

## A $100 CTX offer is ready while the Bitrefill detail request is held. The head enables Get payment quote.

- [Before, light, `21a6ee2ba4424770134a034a9fd5d64c042c8f0c`](before/quote-100-light.png)
- [After, light, `10bc9c44d5179199ba6d7460493fc8a9c1735b2f`](after/quote-100-light.png)
- [Before, dark, `21a6ee2ba4424770134a034a9fd5d64c042c8f0c`](before/quote-100-dark.png)
- [After, dark, `10bc9c44d5179199ba6d7460493fc8a9c1735b2f`](after/quote-100-dark.png)

## A €25 Amazon.de Bitrefill guest offer with an empty receipt email. The head explains the disabled quote button.

- [Before, light, `21a6ee2ba4424770134a034a9fd5d64c042c8f0c`](before/receipt-email-light.png)
- [After, light, `10bc9c44d5179199ba6d7460493fc8a9c1735b2f`](after/receipt-email-light.png)
- [Before, dark, `21a6ee2ba4424770134a034a9fd5d64c042c8f0c`](before/receipt-email-dark.png)
- [After, dark, `10bc9c44d5179199ba6d7460493fc8a9c1735b2f`](after/receipt-email-dark.png)

## A simulated CTX account-read error with Try again available on the head.

- [Before, light, `21a6ee2ba4424770134a034a9fd5d64c042c8f0c`](before/account-error-light.png)
- [After, light, `10bc9c44d5179199ba6d7460493fc8a9c1735b2f`](after/account-error-light.png)
- [Before, dark, `21a6ee2ba4424770134a034a9fd5d64c042c8f0c`](before/account-error-dark.png)
- [After, dark, `10bc9c44d5179199ba6d7460493fc8a9c1735b2f`](after/account-error-dark.png)

## After selecting Savings and reloading, the base selects Main and the head restores Savings.

- [Before, light, `21a6ee2ba4424770134a034a9fd5d64c042c8f0c`](before/wallet-after-reload-light.png)
- [After, light, `10bc9c44d5179199ba6d7460493fc8a9c1735b2f`](after/wallet-after-reload-light.png)
- [Before, dark, `21a6ee2ba4424770134a034a9fd5d64c042c8f0c`](before/wallet-after-reload-dark.png)
- [After, dark, `10bc9c44d5179199ba6d7460493fc8a9c1735b2f`](after/wallet-after-reload-dark.png)

## The head restores CTX merchants after the simulated outage ends and the user clicks Try again.

- [After, light, `10bc9c44d5179199ba6d7460493fc8a9c1735b2f`](after/catalog-after-retry-light.png)
- [After, dark, `10bc9c44d5179199ba6d7460493fc8a9c1735b2f`](after/catalog-after-retry-dark.png)

## The head returns to CTX sign-in after the simulated account-read error clears on retry.

- [After, light, `10bc9c44d5179199ba6d7460493fc8a9c1735b2f`](after/account-after-retry-light.png)
- [After, dark, `10bc9c44d5179199ba6d7460493fc8a9c1735b2f`](after/account-after-retry-dark.png)

## CTX returns the $100 quote while Bitrefill details are still loading

- [After, light, `10bc9c44d5179199ba6d7460493fc8a9c1735b2f`](after/quote-created-light.png)
- [After, dark, `10bc9c44d5179199ba6d7460493fc8a9c1735b2f`](after/quote-created-dark.png)
