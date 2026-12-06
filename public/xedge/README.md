# xEdge version config

`version.json` is read by the xEdge app on launch (`apps/xedge/src/platform/appUpdate.ts`).

- `latest`: newest version on the store. iOS also asks the App Store (iTunes Lookup), and the higher value wins. Users on an older version see a dismissible "Update available" dialog.
- `min`: oldest version still allowed. Users below it see a blocking "Update required" screen with only a store button.
- `forceLatest`: `true` makes every version below `latest` blocking (use for a serious bug).

Raise `latest` for Android after a Play release reaches users; raise `min` only after the new version is live on the store.
