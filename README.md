# xdev.asia

The personal site of Trần Đức Duy (Duy Tran) and xDev: who he is, his personas, the apps, writing, and the pages that apply to every app.

| Page | English | Tiếng Việt |
|---|---|---|
| Home | `/` | `/vi/` |
| Brand | `/brand/` | `/vi/brand/` |
| Terms of Use | `/terms/` | `/vi/terms/` |
| Privacy Policy | `/privacy/` | `/vi/privacy/` |
| Support | `/support/` | `/vi/support/` |
| Delete Say It OK account | `/delete-account/` | `/vi/delete-account/` |
| Apps (index) | `/apps/` | `/vi/apps/` |
| xEdge (product page) | `/apps/xedge/` | `/vi/apps/xedge/` |
| xEdge model (results of the fine-tuned model) | `/apps/xedge/model/` | `/vi/apps/xedge/model/` |
| xEdge dataset browser | `/apps/xedge/model/dataset/` | `/vi/apps/xedge/model/dataset/` |
| AI Research: LLM, RAG and agent self-study roadmap | `/ai-research/lo-trinh-llm-rag-agent/` | `/vi/ai-research/lo-trinh-llm-rag-agent/` |

English is the default. Each language has its own URL, so a store listing can link to one language. Store listings
and verifications link to these addresses and to ids in them (`/vi/privacy/#xedge`): keep both.

`/ui/` is the xDev UI site: its home page, Storybook and showcases, in English (the studio template in Vietnamese). Its source
is [`xdev-asia/xdev-ui`](https://github.com/xdev-asia/xdev-ui); the deploy builds it from `main` there. Its first address,
ui.xdev.asia, forwards here.

## Stack

React 19 and Vite, on the xDev design system [`@xdev-asia/ui`](https://github.com/xdev-asia/xdev-ui): its stylesheet
(tokens for the dark and light themes, component CSS) is imported once in `src/main.tsx`, and pages use its parts
(`BrandMark`, `Button`, `Badge`, `Container`, `DescriptionList`, `Icon`). `src/site.css` only lays pages out, with
the library's tokens: no colour of its own, hairlines instead of shadows, one accent. Its classes start with `xs-`.

`npm run build` runs `vite build`, then `scripts/routes.mjs` renders every route and language with React
(`src/ssr.tsx`) into its own `index.html`, so each URL answers 200 on a static host with the whole page in the
HTML, with its own title, description, share tags and `hreflang` alternates. `npm run dev` renders the route in the
browser instead. `npm run check` (after a build) checks the routes, internal links, images, headings and that no
page asks another host for anything (but for the ad script on the roadmap page); `node scripts/check.mjs --legal <older dist>` also compares the legal pages'
text with an older build.

No cookies, no analytics, no third-party requests, with one exception: the roadmap page
(`ai-research/lo-trinh-llm-rag-agent`, both languages) loads Google AdSense. `scripts/routes.mjs` adds the script
to that page only, `public/ads.txt` holds the publisher id, and the privacy page says what Google receives there.
The fonts (Mona Sans, Geist Mono, and Be Vietnam Pro 800 for the
wordmark) are served from this site (`public/assets/fonts`). The theme follows the system; the theme button keeps the
visitor's choice in the browser's `localStorage` (never sent anywhere). Our only script is the few lines at the end
of `src/main.tsx` (theme button, phone menu, the bar's hairline on scroll); every page reads without it.

`public/assets` also still holds the tasteskill kit (2.5.1, MIT) that the previous design loaded (`system.css`,
`system.js`, `ui/`, `motion/`, `layout/`, `moments/`, `effects/`, `backgrounds/`, `icons/icon.css`). No page loads
those files any more; the icons (`icons/*.svg`), fonts, brand marks and pictures beside them are in use. Never edit
the copies.

## Edit

- Text: `src/content/en.ts` and `src/content/vi.ts`. Both follow `src/content/types.ts`; keep them in step.
- A new app: add it to `home.apps` (and its card in `src/pages/AppCards.tsx`, shown on Home and on `/apps/`), to the Privacy Policy (its own section) and to Support, in both languages. A product page of its own is a page in `src/pages/`, a name in `PAGES` and a path in `PATHS` (`src/routes.ts`), and a `meta` entry.
- Store links of xEdge: `src/content/stores.ts`. The App Store address is `null` until its numeric id is known; the page then prints the words without a link.
- Change the terms or the policy: also change the effective date (`UPDATED`) in both files.

## Run

```bash
NODE_AUTH_TOKEN=<token with read:packages> npm install
npm run dev        # http://localhost:5173
npm run build      # dist/
# xDev UI into dist/ui/, from a checkout of xdev-asia/xdev-ui (the check needs it):
DEMO_BASE=/ui/ corepack pnpm -C ../xdev-ui build:demo && node scripts/ui.mjs ../xdev-ui/dist-demo
npm run check      # routes, links, images, headings, third-party requests
```

## Deploy

`.github/workflows/pages.yml` builds and deploys to GitHub Pages on a push to `main`, and every half hour when `main` of
`xdev-asia/xdev-ui` has a commit that `/ui/version.txt` does not name. *Run workflow* deploys at once. `public/CNAME` sets the
domain to `xdev.asia`.
