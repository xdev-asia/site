// After `vite build`: write one index.html per route and language, prerendered with React, so every URL answers
// 200 on a static host with its whole page in the HTML (readable without script), its own <title>,
// description, share tags, language alternates and lang.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const shell = readFileSync(join(dist, "index.html"), "utf8");

// Load the TypeScript content, routes and the renderer through Vite, so titles and pages have one source.
const vite = await createServer({ root, server: { middlewareMode: true }, appType: "custom", logLevel: "error" });
const { en } = await vite.ssrLoadModule("/src/content/en.ts");
const { vi } = await vite.ssrLoadModule("/src/content/vi.ts");
const { PAGES, LANGS, hrefFor } = await vite.ssrLoadModule("/src/routes.ts");
const { pageKind } = await vite.ssrLoadModule("/src/kit.ts");
const { render } = await vite.ssrLoadModule("/src/ssr.tsx");
await vite.close();

const SITE = "https://xdev.asia";
const LOCALE = { en: "en_US", vi: "vi_VN" };
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
// React 19 hoists a <link rel="preload" as="image"> for every eager <img> to the front of the markup; on a
// static page they would sit in <body> before the header, so they go (the images load from their tags).
const markup = (lang, name) => render(lang, name).replace(/<link rel="preload" as="image"[^>]*\/>/g, "");

/** The same page in each language, and English as the default, for search engines. */
const alternates = (name) =>
  [...LANGS.map((l) => [l, hrefFor(name, l)]), ["x-default", hrefFor(name, "en")]]
    .map(([l, href]) => `<link rel="alternate" hreflang="${l}" href="${SITE}${href}" />`)
    .join("\n    ");

// Ads: only the pages named here load Google AdSense (Auto ads), and the privacy page says which. The publisher
// id is the one in public/ads.txt. scripts/check.mjs fails when any other page asks Google for the script.
const ADS_PAGES = ["roadmap"];
const adsClient = `ca-${readFileSync(join(dist, "ads.txt"), "utf8").match(/pub-\d+/)[0]}`;
const adsScript = `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsClient}" crossorigin="anonymous"></script>`;

function page(lang, name, meta, url) {
  const [width, height] = meta.imageSize ?? [1200, 750];
  const html = shell
    .replace(/<html lang="[^"]*"/, `<html lang="${lang}" data-page="${pageKind(name)}"`)
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(meta.description)}$2`)
    .replace(/(<meta property="og:locale" content=")[^"]*(")/, `$1${LOCALE[lang]}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(meta.title)}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(meta.description)}$2`)
    // a page with its own share picture (meta.image, with meta.imageSize when it is not 1200 x 750)
    .replace(/(<meta property="og:image" content=")[^"]*(")/, (m, a, b) => (meta.image ? `${a}${SITE}${meta.image}${b}` : m))
    .replace(/(<meta property="og:image:width" content=")[^"]*(")/, `$1${meta.image ? width : 1200}$2`)
    .replace(/(<meta property="og:image:height" content=")[^"]*(")/, `$1${meta.image ? height : 750}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${SITE}${url}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, url ? `$1${SITE}${url}$2` : "$1$2")
    .replace("<!--alternates-->", [name ? alternates(name) : "", ADS_PAGES.includes(name) ? adsScript : ""].filter(Boolean).join("\n    "))
    .replace("<!--app-html-->", markup(lang, name));
  // the 404 page has no canonical address
  return url ? html : html.replace(/\s*<link rel="canonical" href="">/, "").replace(/\s*<meta property="og:url"[^>]*>/, "").replace("</title>", '</title>\n    <meta name="robots" content="noindex" />');
}

const content = { en, vi };
let count = 0;
for (const lang of LANGS) {
  for (const name of PAGES) {
    const url = hrefFor(name, lang);
    const file = join(dist, url, "index.html");
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, page(lang, name, content[lang].meta[name], url));
    count++;
  }
}
// GitHub Pages serves 404.html, with status 404, for unknown paths.
writeFileSync(join(dist, "404.html"), page("en", null, en.meta.notFound, ""));
console.log(`routes: ${count} pages + 404.html`);
