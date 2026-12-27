// After `npm run build`: checks on the pages in dist/. Run with `node scripts/check.mjs` (or `npm run check`).
//   1. every route has its index.html, in both languages, plus 404.html and the files stores and verifiers read;
//   2. every internal link and every local src/srcset/href asset resolves to a file in dist/, and a link's
//      #fragment names an id on the page it leads to;
//   3. every <img> has an alt attribute, width and height, and every image but a page's first loads lazily;
//   4. every page has exactly one <h1>, a <title>, a description, a canonical address and its language alternates;
//   5. no page asks another host for anything (script, style, image, font, frame), except the one ad script on
//      the pages in ADS_ROUTES: the privacy policy says both, and must link to each of those pages;
//   6. only the Firebase chunk (src/firebase.ts, loaded by the roadmap page alone) names Google's statistics hosts,
//      and the privacy policy names Firebase;
//   7. the xDev UI site is in dist/ui (scripts/ui.mjs), built for that path, and asks no other host either.
// With `--legal <dir>` it also compares the visible text and the ids of the legal pages with an older build
// in <dir> (for example the dist/ of main) and prints every difference.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");

const LANGS = ["", "vi/"];
const ROUTES = ["", "apps/", "apps/xedge/", "apps/xedge/model/", "apps/xedge/model/dataset/", "brand/", "terms/", "privacy/", "support/", "delete-account/", "ai-research/lo-trinh-llm-rag-agent/"];
const LEGAL = ["terms/", "privacy/", "support/", "delete-account/"];
const KEEP = ["CNAME", "google798cf88a2dfcdc11.html", "app-ads.txt", "ads.txt", ".nojekyll", "404.html"];
const ADS_LINES = ["google.com, pub-4477428104110157, DIRECT, f08c47fec0942fa0"];
/** The pages that show ads, and the one script they load from another host for it. No other page may. */
const ADS_ROUTES = ["ai-research/lo-trinh-llm-rag-agent/"];
const ADS_SCRIPT = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-${ADS_LINES[0].match(/pub-\d+/)[0]}`;
/** Hosts that collect statistics: only the Firebase chunk, which the roadmap page alone loads, may name them. */
const STATS_HOSTS = /firebase(installations|logging|remoteconfig)?\.googleapis\.com|googletagmanager\.com|google-analytics\.com/;
/** Ids that store listings and other sites link to: they must stay. */
const ANCHORS = { "privacy/": ["xedge", "sayitok"], "terms/": ["xedge", "sayitok", "sayitok-sources"] };

const errors = [];
const fail = (page, message) => errors.push(`${page}: ${message}`);
const read = (file) => readFileSync(file, "utf8");
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ");

/** A site path ("/vi/privacy/", "/assets/x.png") to its file in dist, or null when there is none. */
function fileFor(path) {
  const clean = decodeURI(path.split(/[?#]/)[0]);
  const target = join(dist, clean);
  if (clean.endsWith("/")) return existsSync(join(target, "index.html")) ? join(target, "index.html") : null;
  return existsSync(target) && statSync(target).isFile() ? target : null;
}

const idsOf = (html) => new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));

// ---------------------------------------------------------------- 1. files
for (const file of KEEP) if (!existsSync(join(dist, file))) fail(file, "missing from dist");
// app-ads.txt is read for the apps (AdMob), ads.txt for this website (AdSense): the same seller line in both.
for (const file of ["app-ads.txt", "ads.txt"]) {
  const ads = existsSync(join(dist, file)) ? read(join(dist, file)).split("\n").map((l) => l.trim()) : [];
  for (const line of ADS_LINES) if (!ads.includes(line)) fail(file, `line missing: ${line}`);
}

const pages = [];
for (const lang of LANGS) {
  for (const route of ROUTES) {
    const url = `/${lang}${route}`;
    const file = join(dist, lang, route, "index.html");
    if (!existsSync(file)) fail(url, "no index.html in dist");
    else pages.push({ url, lang: lang ? "vi" : "en", route, html: read(file) });
  }
}

// ---------------------------------------------------------------- 2 to 5. each page
for (const { url, lang, route, html } of pages) {
  const body = html.slice(html.indexOf("<body"));
  const head = html.slice(0, html.indexOf("<body"));

  if (!html.includes(`<html lang="${lang}"`)) fail(url, `<html lang> is not "${lang}"`);
  const h1 = (body.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) fail(url, `${h1} <h1> elements (expected 1)`);
  if (!/<title>[^<]+<\/title>/.test(head)) fail(url, "no <title>");
  if (!/<meta name="description" content="[^"]{20,}"/.test(head)) fail(url, "no meta description");
  if (!head.includes(`<link rel="canonical" href="https://xdev.asia${url}"`)) fail(url, "canonical address is missing or wrong");
  if (!head.includes(`<meta property="og:url" content="https://xdev.asia${url}"`)) fail(url, "og:url is missing or wrong");
  for (const name of ["og:title", "og:description", "og:image"]) if (!head.includes(`property="${name}"`)) fail(url, `no ${name}`);
  for (const [hreflang, path] of [["en", `/${route}`], ["vi", `/vi/${route}`], ["x-default", `/${route}`]]) {
    if (!head.includes(`<link rel="alternate" hreflang="${hreflang}" href="https://xdev.asia${path}"`)) fail(url, `no hreflang ${hreflang} alternate`);
  }
  const shared = attr(head.match(/<meta property="og:image"[^>]*>/)?.[0] ?? "", "content");
  if (shared && !fileFor(shared.replace("https://xdev.asia", ""))) fail(url, `og:image does not exist: ${shared}`);

  // images
  const imgs = body.match(/<img\b[^>]*>/g) ?? [];
  imgs.forEach((img, i) => {
    const src = attr(img, "src") ?? "(no src)";
    if (attr(img, "alt") === undefined) fail(url, `<img> without alt: ${src}`);
    if (!attr(img, "width") || !attr(img, "height")) fail(url, `<img> without width and height: ${src}`);
    if (i > 2 && attr(img, "loading") !== "lazy") fail(url, `<img> below the first screen is not lazy: ${src}`);
  });

  // links and assets
  const refs = [];
  for (const tag of html.match(/<(a|link|script|img|source|iframe|video|audio)\b[^>]*>/g) ?? []) {
    const name = tag.match(/^<(\w+)/)[1];
    for (const key of ["href", "src"]) {
      const value = attr(tag, key);
      if (value !== undefined) refs.push({ name, tag, value: decode(value) });
    }
    for (const part of (attr(tag, "srcset") ?? "").split(",")) if (part.trim()) refs.push({ name, tag, value: part.trim().split(/\s+/)[0] });
  }
  for (const { name, tag, value } of refs) {
    if (/^(mailto:|tel:)/.test(value)) continue;
    if (/^(https?:)?\/\//.test(value)) {
      // Another host. A plain link the visitor may follow is fine; anything the page loads by itself is not.
      const loads = name !== "a" && !(name === "link" && /rel="(canonical|alternate)"/.test(tag));
      const adScript = name === "script" && value === ADS_SCRIPT && ADS_ROUTES.includes(route);
      if (loads && !adScript) fail(url, `third-party request: <${name}> ${value}`);
      continue;
    }
    if (value.startsWith("#")) {
      if (value.length > 1 && !idsOf(html).has(value.slice(1))) fail(url, `link to a missing id: ${value}`);
      continue;
    }
    if (!value.startsWith("/")) {
      fail(url, `relative address (use a path from the root): ${value}`);
      continue;
    }
    const file = fileFor(value);
    if (!file) {
      fail(url, `broken internal link or asset: ${value}`);
      continue;
    }
    const fragment = value.split("#")[1];
    if (fragment && file.endsWith(".html") && !idsOf(read(file)).has(fragment)) fail(url, `link to a missing id: ${value}`);
  }
  const adScripts = refs.filter((ref) => ref.name === "script" && ref.value === ADS_SCRIPT).length;
  if (ADS_ROUTES.includes(route) && adScripts !== 1) fail(url, `${adScripts} ad scripts (expected 1)`);
  // the privacy page must name every page that shows ads
  if (route === "privacy/") {
    for (const ad of ADS_ROUTES) if (!html.includes(`href="${url.slice(0, -route.length)}${ad}"`)) fail(url, `no link to the page with ads: ${ad}`);
    if (!html.includes("Firebase Performance Monitoring") || !html.includes("Google Analytics")) fail(url, "does not name the statistics on the roadmap page");
  }
  if (/url\(\s*["']?https?:/.test(html) || /@import/.test(html)) fail(url, "inline CSS asks another host");
  if (/document\.cookie/.test(html)) fail(url, "inline script touches cookies");

  for (const id of ANCHORS[route] ?? []) if (!idsOf(html).has(id)) fail(url, `anchor #${id} is gone (store listings link to it)`);
}

// the built CSS and JS must not ask another host either
for (const file of readdirSync(join(dist, "assets")).filter((f) => /\.(css|js)$/.test(f))) {
  const text = read(join(dist, "assets", file));
  if (file.endsWith(".css") && /(url\(\s*["']?|@import\s+["'])(https?:)?\/\//.test(text)) fail(`assets/${file}`, "CSS asks another host");
  if (/document\.cookie\s*=/.test(text)) fail(`assets/${file}`, "sets a cookie");
  if (!file.startsWith("firebase-") && STATS_HOSTS.test(text)) fail(`assets/${file}`, "names a statistics host outside the Firebase chunk");
}
const firebaseChunks = readdirSync(join(dist, "assets")).filter((f) => /^firebase-.*\.js$/.test(f));
if (firebaseChunks.length !== 1) fail("assets/", `${firebaseChunks.length} Firebase chunks (expected 1)`);
if (/(url\(|@import\s+["'])\s*["']?(https?:)?\/\//.test(read(join(dist, "assets/fonts/fonts.css")))) fail("assets/fonts/fonts.css", "fonts are not served from this site");

// ---------------------------------------------------------------- 7. xDev UI at /ui/
const UI = ["", "storybook/", "showcase/admin/", "showcase/portal/", "showcase/studio/"];
for (const path of UI) {
  const file = join(dist, "ui", path, "index.html");
  if (!existsSync(file)) {
    fail(`/ui/${path}`, "no index.html in dist: run scripts/ui.mjs first (see README)");
    continue;
  }
  for (const [tag] of read(file).matchAll(/<(link|script|img|source|iframe)\b[^>]*>/g)) {
    const value = attr(tag, "src") ?? attr(tag, "href") ?? "";
    if (/^(https?:)?\/\//.test(value)) {
      if (!/rel="canonical"/.test(tag)) fail(`/ui/${path}`, `third-party request: ${value}`);
    } else if (value.startsWith("/") ? !fileFor(value) : value && !value.startsWith("data:") && !fileFor(new URL(value, `https://xdev.asia/ui/${path}`).pathname)) {
      fail(`/ui/${path}`, `missing file (was it built with DEMO_BASE=/ui/?): ${value}`);
    }
  }
}
if (!existsSync(join(dist, "ui/version.txt"))) fail("/ui/version.txt", "missing from dist");
for (const name of existsSync(join(dist, "ui")) ? readdirSync(join(dist, "ui"), { recursive: true }) : []) {
  if (name.endsWith(".css") && /(url\(\s*["']?|@import\s*["'])(https?:)?\/\//.test(read(join(dist, "ui", name)))) fail(`/ui/${name}`, "CSS asks another host");
}

// ---------------------------------------------------------------- legal text against an older build
/** The visible text of <main>, one line per block element, in document order. */
function textOf(html) {
  const main = html.match(/<main\b[^>]*>([\s\S]*)<\/main>/)?.[1] ?? "";
  return decode(
    main
      .replace(/<(script|style)\b[\s\S]*?<\/\1>/g, "")
      .replace(/<svg\b[\s\S]*?<\/svg>/g, "")
      .replace(/<\/?(p|li|h[1-6]|div|section|article|nav|ol|ul|header|summary|details|dt|dd|br)\b[^>]*>/g, "\n")
      .replace(/<[^>]+>/g, ""),
  )
    .split("\n")
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter(Boolean);
}
const hrefsOf = (html) => [...(html.match(/<main\b[\s\S]*<\/main>/)?.[0] ?? "").matchAll(/<a\b[^>]*\shref="([^"]+)"/g)].map((m) => decode(m[1]));
const mainIds = (html) => [...idsOf(html.match(/<main\b[\s\S]*<\/main>/)?.[0] ?? "")].sort();

const legalAt = process.argv.indexOf("--legal");
if (legalAt > -1) {
  const old = process.argv[legalAt + 1];
  console.log(`\nLegal pages: visible text, ids and links of <main>, ${old} (old) against dist (new)`);
  for (const lang of LANGS) {
    for (const route of LEGAL) {
      const url = `/${lang}${route}`;
      const before = read(join(old, lang, route, "index.html"));
      const after = read(join(dist, lang, route, "index.html"));
      const a = textOf(before);
      const b = textOf(after);
      const removed = a.filter((line) => !b.includes(line));
      const added = b.filter((line) => !a.includes(line));
      const kept = a.filter((line) => b.includes(line));
      const sameOrder = kept.join("\n") === b.filter((line) => a.includes(line)).join("\n");
      const idsGone = mainIds(before).filter((id) => !mainIds(after).includes(id));
      const idsNew = mainIds(after).filter((id) => !mainIds(before).includes(id));
      const linksGone = hrefsOf(before).filter((h) => !hrefsOf(after).includes(h));
      const linksNew = hrefsOf(after).filter((h) => !hrefsOf(before).includes(h));
      const same = !removed.length && !added.length && sameOrder && !idsGone.length && !linksGone.length;
      console.log(`\n${url}: ${a.length} lines before, ${b.length} after: ${same && !idsNew.length && !linksNew.length ? "identical" : same ? "text identical" : "DIFFERENT"}`);
      if (!sameOrder) console.log("  the order of the unchanged lines changed");
      for (const line of removed) console.log(`  - ${line}`);
      for (const line of added) console.log(`  + ${line}`);
      if (idsGone.length) console.log(`  ids removed: ${idsGone.join(", ")}`);
      if (idsNew.length) console.log(`  ids added: ${idsNew.join(", ")}`);
      if (linksGone.length) console.log(`  links removed: ${linksGone.join(", ")}`);
      if (linksNew.length) console.log(`  links added: ${linksNew.join(", ")}`);
    }
  }
}

console.log(`\ncheck: ${pages.length} pages, ${errors.length} problem${errors.length === 1 ? "" : "s"}`);
for (const e of errors) console.log(`  ${e}`);
process.exit(errors.length ? 1 : 0);
