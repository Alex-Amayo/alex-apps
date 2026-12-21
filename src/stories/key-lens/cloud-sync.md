---
topic: Offline-first sync and conflict resolution
steps:
  - Device saves edits locally
  - Server compares saved project revisions
branches:
  - Same revision | Save the update
  - Conflicting edits | Keep both versions
---
Imagine changing the bass line on your phone while your laptop still has an older version. Then you edit the chords on the laptop. Which edit wins?

I built Key Lens to save locally first. When a device reconnects, it checks for changes and sends the revision it started from. If both copies changed, the app keeps the cloud version and saves your local edit as a separate project.
