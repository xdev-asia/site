export type Lang = "en" | "vi";
export type PageName = "home" | "apps" | "xedge" | "xedge-model" | "xedge-dataset" | "brand" | "terms" | "privacy" | "support" | "delete-account" | "roadmap";

export const LANGS: Lang[] = ["en", "vi"];
export const PAGES: PageName[] = ["home", "apps", "xedge", "xedge-model", "xedge-dataset", "brand", "terms", "privacy", "support", "delete-account", "roadmap"];

/** The path of a page under its language, when it is not the page's own name: product pages live under the apps index ("apps/"). */
const PATHS: Partial<Record<PageName, string>> = {
  xedge: "apps/xedge",
  "xedge-model": "apps/xedge/model",
  "xedge-dataset": "apps/xedge/model/dataset",
  /** AI Research: writing and study material, under its own section. */
  roadmap: "ai-research/lo-trinh-llm-rag-agent",
};
/** Hungi has its own site; its first address here (/app/hungi-ai/, linked from store listings) forwards there from public/. */
export const HUNGI_SITE: Record<Lang, string> = { en: "https://hungiai.com/", vi: "https://hungiai.com/vi/" };

const pathOf = (page: PageName): string => PATHS[page] ?? page;

/** English lives at the root ("/terms/"), Vietnamese under "/vi/" ("/vi/terms/"). */
export function hrefFor(page: PageName, lang: Lang): string {
  const base = lang === "en" ? "/" : `/${lang}/`;
  return page === "home" ? base : `${base}${pathOf(page)}/`;
}

/** Pure: "/vi/terms/" -> { lang: "vi", page: "terms" }; an unknown path has page null. */
export function matchRoute(pathname: string): { lang: Lang; page: PageName | null } {
  const parts = pathname.split("/").filter(Boolean);
  const lang: Lang = parts[0] === "vi" ? "vi" : "en";
  if (lang === "vi") parts.shift();
  if (parts.length === 0) return { lang, page: "home" };
  const path = parts.join("/");
  const page = PAGES.find((p) => p !== "home" && pathOf(p) === path);
  return { lang, page: page ?? null };
}
