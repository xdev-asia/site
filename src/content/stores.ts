/**
 * Store addresses of the apps, in one place.
 *
 * TODO(owner): set `ios` to the App Store address of xEdge (https://apps.apple.com/app/id<numeric id>) once the
 * numeric id is at hand. While it is `null` the page prints "On the App Store — search xEdge" without a link,
 * so no made-up address is ever published.
 */
export const XEDGE_STORES: { ios: string | null; android: string } = {
  ios: null,
  // Closed testing on Google Play, package asia.xdev.xedge.
  android: "https://play.google.com/apps/testing/asia.xdev.xedge",
};

/** The contact address printed on the xEdge page and its store listings. */
export const XEDGE_MAIL = "asia.xdev@gmail.com";
