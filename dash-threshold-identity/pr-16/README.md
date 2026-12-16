# Multisig group verification and InstantSend

The before build comes from `080e272a634a46a5290fd3211896bb05d78c9ba0` (bundle `735758792dd0`). The after build comes from `e0c2ef966ac45b14f9d16a46cd13d1d851423295` (bundle `2a419b1c865e`). Both builds ran in fresh Chromium profiles at 1× with a 960 × 900 dark viewport and a 390 × 844 light viewport.

The two synthetic participants Amber and Indigo used the first two public test vectors in the test suite. Both profiles joined Demo Group on an isolated testnet fixture. Each build used a fresh in-memory relay, the same clock and room `t_a1a1a1a1a1a1a1a1a1a1a1a1a1a1a1a1`, and completed ceremony `4b53956192e04aa5e51642e2b7f2b0c640909a903507ffd1ad1b7a43b868c812`. The group code is `40A4-7721-8C96-3BCF-0F72` on both devices. Compare the rows as the viewer changes.

The funding address has a simulated zero balance. For top-ups and proposals, a synthetic confirmation in the relay history supplies identity `FZ93UcXzLf2RrEfVfqJc1jjHNARzKdSiB7dEDUXeQFLF`. Live balance reads are disabled. The screenshots show the funding instructions. A separate simulated ISLock exercise tested unmined funding without spending on a live network.

[Failed recovery on the second device](after/recovery-390-light.png) shows a separate run with one synthetic 0.5 tDASH asset lock, a simulated Platform rejection (10513) and a simulated 20-minute timeout. Both errors reach the peer in one broadcast record. The base has no InstantSend registration path for this case.

[Group keys interaction](check.gif) shows four successive states of the same ceremony at two seconds per frame. Reporting a mismatch clears confirmation and disables acceptance. Rechecking the code enables acceptance, and the list remains while the peer decides.

| View | Before — exact base | After — full PR head |
| --- | --- | --- |
| Members, one code covers both people | [![before Members, one code covers both people](before/members-390-light.png)](before/members-390-light.png) | [![after Members, one code covers both people](after/members-390-light.png)](after/members-390-light.png) |
| Mismatch warning | [![before Mismatch warning](before/mismatch-390-light.png)](before/mismatch-390-light.png) | [![after Mismatch warning](after/mismatch-390-light.png)](after/mismatch-390-light.png) |
| Ceremony setup | [![before Ceremony setup](before/setup-390-light.png)](before/setup-390-light.png) | [![after Ceremony setup](after/setup-390-light.png)](after/setup-390-light.png) |
| Amber accepting on desktop | [![before Amber accepting on desktop](before/keys-960-dark.png)](before/keys-960-dark.png) | [![after Amber accepting on desktop](after/keys-960-dark.png)](after/keys-960-dark.png) |
| Indigo accepting on mobile | [![before Indigo accepting on mobile](before/peer-390-light.png)](before/peer-390-light.png) | [![after Indigo accepting on mobile](after/peer-390-light.png)](after/peer-390-light.png) |
| Amber waiting for Indigo | [![before Amber waiting for Indigo](before/waiting-390-light.png)](before/waiting-390-light.png) | [![after Amber waiting for Indigo](after/waiting-390-light.png)](after/waiting-390-light.png) |
| Group keys ready | [![before Group keys ready](before/ready-390-light.png)](before/ready-390-light.png) | [![after Group keys ready](after/ready-390-light.png)](after/ready-390-light.png) |
| Funding guidance on desktop | [![before Funding guidance on desktop](before/funding-960-dark.png)](before/funding-960-dark.png) | [![after Funding guidance on desktop](after/funding-960-dark.png)](after/funding-960-dark.png) |
| Funding guidance on mobile | [![before Funding guidance on mobile](before/funding-390-light.png)](before/funding-390-light.png) | [![after Funding guidance on mobile](after/funding-390-light.png)](after/funding-390-light.png) |
| Top-up guidance | [![before Top-up guidance](before/topup-390-light.png)](before/topup-390-light.png) | [![after Top-up guidance](after/topup-390-light.png)](after/topup-390-light.png) |
| Proposal history | [![before Proposal history](before/proposals-390-light.png)](before/proposals-390-light.png) | [![after Proposal history](after/proposals-390-light.png)](after/proposals-390-light.png) |
