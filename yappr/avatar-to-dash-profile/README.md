# yappr: the profile picture goes to the Dash profile, and nothing closed is offered

- **Before:** master `9ac3cf49` components (`avatar-customization`, `banner-customization`, `profile-edit-form`, `edit-profile-modal`, `use-avatar`, `ipfs-image`, `profile-image-upload`).
- **After:** `feat/avatar-to-dash-profile`, captured at `f90df77b`; since rebased onto master `1b8f3b92` as `1dc39144` with no change to these screens. The saved-state captures are from `4df70b86`, whose fixture reads back the avatar it saved.
- **Fixture:** the `e2e/components-staging` harness (the app's real components, every chain read and write replaced by a mock) in headless Chromium, 720 px and 390 px wide at 2x, light and dark. Images are stand-ins served to the page.
  "Closed" is mainnet today: no moderation team is seated, so Platform refuses a Yappr profile write. "Open" is after a team is seated.
  In the before set, the mock refuses the save the way mainnet does.
