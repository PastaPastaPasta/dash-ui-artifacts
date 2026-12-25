# dashpay/status: Yappr page checks on the Websites page

- Before: exact base `c097635b97f39ab09f132d944b6bb79a2bf27a69`
- After: PR head `76a82a7d16ac40aee86f42048f47bf49dee9578d`
- Synthetic fixture for `/api/websites`, the same ten dash.org rows, clock and viewport (1280x900, 390x844) in both. The after fixture adds the four Yappr rows, two of them failing on purpose to show the new labels.
