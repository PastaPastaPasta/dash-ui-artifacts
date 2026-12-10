# Platform upload guard in the file-commit panel

[Dash Forge PR 968](https://github.com/PastaPastaPasta/dash-forge/pull/968), review-fix head `cd9e5a2b0496e5a3bd4cb4b4181beaa3378a8658`. The reviewed head was `c18d1a10675d8e8eb266f43f46a6936aa46e51e7` and the PR merge base is `0caaecfd1387e234ca0c0cd62d1d66ddd429a9de`.

Both after-shots use the mounted file-commit panel with a synthetic direct edit to main. The fixture calls the real storage path with a fake SDK and a write guard that refuses the upload, then passes that error through the commit runner’s error formatter. The storage settings and step events are mocked. No network write is made. The 390 CSS-pixel viewport uses the project’s Tailwind CSS and a 2× device scale.

| Light | Dark |
|---|---|
| ![File commit and retry, light](upload-390-light.png) | ![File commit and retry, dark](upload-390-dark.png) |
