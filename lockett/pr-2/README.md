# Lockett PR #2 captures

Source: PastaPastaPasta/lockett, PR #2.

- `before/`: exact base, `cbccc77` (cbccc77989d025230577ac93e43f17553bc20820)
- `after/`: PR head, fcb90dc38ba561a5d9c1f6d8a4df2fb361683702

Shared UI in headless Chromium with the offline mock client and sample data, desktop (1100x860) and mobile (390x844), light and dark. The same fixture drives both revisions: a 420-item sample import file, an estimate of 400 documents, 20 items already in the vault, 0.25 DASH of write budget left, and 38 items still pending after the import. The base ignores the values it has no UI for, which is why it shows 420 items against 400 documents.

| Capture | What it shows |
| --- | --- |
| offline-* | Sync status without a connection |
| import-preview-* | Import preview for a file that partly exists and costs more than the remaining budget |
| import-result-* | Result when some items could not be sent yet |
