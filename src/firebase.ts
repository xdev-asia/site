/*
  Firebase on the roadmap page only: Google Analytics (page views, reading) and Performance Monitoring (load times).
  main.tsx loads this file on that page alone, on xdev.asia itself, and not when the browser sends Global Privacy
  Control or Do Not Track. The privacy page says all of this, and scripts/check.mjs lets only this chunk name
  Google's hosts.

  The web config is not a secret: Firebase puts it in every web page that uses it, and it grants nothing by itself.
*/
import { initializeApp } from "firebase/app";
import { initializeAnalytics } from "firebase/analytics";
import { getPerformance } from "firebase/performance";

const config = {
  apiKey: "AIzaSyCXPcFu9GTx_8RR4ece2d2rGB1m5Q3ou00",
  authDomain: "xdev-asia.firebaseapp.com",
  projectId: "xdev-asia",
  storageBucket: "xdev-asia.firebasestorage.app",
  messagingSenderId: "638081415326",
  appId: "1:638081415326:web:2ac782326803e3f8fce38f",
  measurementId: "G-CXVDY07EE0",
};

export function startFirebase() {
  const app = initializeApp(config);
  // No Google signals and no ad personalisation from these statistics: they only count reading.
  initializeAnalytics(app, { config: { allow_google_signals: false, allow_ad_personalization_signals: false } });
  getPerformance(app);
}
