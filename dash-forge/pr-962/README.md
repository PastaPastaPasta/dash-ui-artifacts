# dash-forge PR #962: issue and PR lists start before branch history

Mainnet issues page of the `dash-forge` mirror, signed out, cold browser, 6 s after navigation.
- Before: master 242d41e8b, local mainnet build.
- After: master + #962 (489d48735 + cf96c8e73) + #961 (which only touches IPFS reads; this page reads none), local mainnet build.

The settled page is the same. The change is when the list arrives (median cold load to first issue row: desktop 3.2 → 2.3 s, phone 3.1 → 2.4 s, from 6 interleaved runs each).
