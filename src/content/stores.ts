/**
 * Store addresses of the apps, in one place.
 * `ios: null` prints "On the App Store — search xEdge" without a link.
 */
export const XEDGE_STORES: { ios: string | null; android: string } = {
  ios: "https://apps.apple.com/app/id6842892845",
  // Closed testing on Google Play, package asia.xdev.xedge.
  android: "https://play.google.com/apps/testing/asia.xdev.xedge",
};

/** The contact address printed on the xEdge page and its store listings. */
export const XEDGE_MAIL = "asia.xdev@gmail.com";
