# evovote#16

- Before: base `v2` at `d11ceb9a6df64850407709e1ffb28a320dba1aca`
- After: PR head `da10834ffbf3579f7f3f66aa68b796c6d52f4297`
- Fixture: live testnet, home page, light theme, 1280x1000 and 390x844, captured about three minutes apart. Testnet had yes/no governance polls open and no contested ones.
- Shows: the read-failure warning is gone. `qarunvote` went from "awaiting result" to "awarded" between captures; that is chain state, not the change.
