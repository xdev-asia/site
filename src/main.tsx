import "@xdev-asia/ui/styles.css";
import "./site.css";
import { pageKind } from "./kit";

/**
 * In a build every route is prerendered (scripts/routes.mjs), so the page is already in the HTML.
 * Under `vite dev` the shell is empty: render the route here first.
 */
if (!document.querySelector("body > main")) {
  const [{ createRoot }, { flushSync }, { App }, { matchRoute }] = await Promise.all([
    import("react-dom/client"),
    import("react-dom"),
    import("./App"),
    import("./routes"),
  ]);
  const { lang, page } = matchRoute(window.location.pathname);
  document.documentElement.lang = lang;
  document.documentElement.dataset.page = pageKind(page);
  const host = document.createElement("div");
  host.style.display = "contents";
  document.body.prepend(host);
  flushSync(() => createRoot(host).render(<App lang={lang} page={page} />));
}

/*
  The pages' only behaviour, on top of markup that works without it (the dataset browser, below, is the exception):
  - the theme button flips dark and light and keeps the choice in this browser (localStorage, never sent);
  - the bar gets a hairline once the page has scrolled;
  - the phone menu (a <details>) closes on Escape and after a link in it is followed.
*/
const root = document.documentElement;

// The dataset browser is the one part that needs script; its code loads only on its own page.
const dataset = document.querySelector<HTMLElement>("[data-dataset]");
if (dataset) void import("./dataset").then(({ startDataset }) => startDataset(dataset));

for (const button of document.querySelectorAll<HTMLButtonElement>("[data-theme-toggle]")) {
  button.addEventListener("click", () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("xdev-theme", next);
    } catch {
      // Private mode: the choice lasts for this page only.
    }
  });
}

const onScroll = () => root.toggleAttribute("data-scrolled", window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

for (const menu of document.querySelectorAll<HTMLDetailsElement>("details[data-menu]")) {
  menu.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !menu.open) return;
    menu.open = false;
    menu.querySelector("summary")?.focus();
  });
  menu.addEventListener("click", (event) => {
    if ((event.target as HTMLElement).closest("a")) menu.open = false;
  });
}
