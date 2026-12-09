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
  - the phone menu (a <details>) closes on Escape and after a link in it is followed;
  - with a mouse and no request for less motion, things follow the pointer: [data-tilt] leans toward it,
    [data-spot] lights up under it, [data-parallax] shifts its picture a little (all three only set CSS variables);
  - the roadmap keeps which lab tasks are ticked in this browser (localStorage, never sent), counts them on the
    page and on its map, and opens a week from the map in a drawer (the week's own section, moved there and back);
  - the roadmap, and no other page, loads Firebase statistics (./firebase.ts).
*/
const root = document.documentElement;

// The dataset browser is the one part that needs script; its code loads only on its own page.
const dataset = document.querySelector<HTMLElement>("[data-dataset]");
if (dataset) void import("./dataset").then(({ startDataset }) => startDataset(dataset));

// Statistics (Firebase Analytics and Performance Monitoring) on the roadmap page only, on the real site only,
// and not for a browser that asks not to be tracked. The privacy page says so.
const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
const optedOut = nav.globalPrivacyControl === true || nav.doNotTrack === "1";
if (document.querySelector(".xs-roadmap") && location.hostname === "xdev.asia" && !optedOut) {
  void import("./firebase").then(({ startFirebase }) => startFirebase());
}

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

// Depth that follows the pointer. The CSS does the drawing; this only says where the pointer is.
const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
if (fine.matches && !calm.matches) {
  for (const el of document.querySelectorAll<HTMLElement>("[data-tilt]")) {
    el.addEventListener("pointermove", (event) => {
      const box = el.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width;
      const y = (event.clientY - box.top) / box.height;
      el.style.setProperty("--ry", `${((x - 0.5) * 14).toFixed(2)}deg`);
      el.style.setProperty("--rx", `${((0.5 - y) * 10).toFixed(2)}deg`);
      el.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
      el.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
      el.toggleAttribute("data-live", true);
    });
    el.addEventListener("pointerleave", () => {
      el.removeAttribute("data-live");
      for (const name of ["--rx", "--ry", "--gx", "--gy"]) el.style.removeProperty(name);
    });
  }
  for (const el of document.querySelectorAll<HTMLElement>("[data-spot]")) {
    el.addEventListener("pointermove", (event) => {
      const box = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${Math.round(event.clientX - box.left)}px`);
      el.style.setProperty("--my", `${Math.round(event.clientY - box.top)}px`);
      el.toggleAttribute("data-live", true);
    });
    el.addEventListener("pointerleave", () => el.removeAttribute("data-live"));
  }
  for (const el of document.querySelectorAll<HTMLElement>("[data-parallax]")) {
    el.addEventListener("pointermove", (event) => {
      const box = el.getBoundingClientRect();
      el.style.setProperty("--px", (((event.clientX - box.left) / box.width) * 2 - 1).toFixed(3));
      el.style.setProperty("--py", (((event.clientY - box.top) / box.height) * 2 - 1).toFixed(3));
    });
    el.addEventListener("pointerleave", () => {
      el.style.removeProperty("--px");
      el.style.removeProperty("--py");
    });
  }
}

// The roadmap lab tasks: which are ticked stays in this browser, under one key, as a list of task ids.
const tasks = [...document.querySelectorAll<HTMLInputElement>("input[data-task]")];
if (tasks.length) {
  const KEY = "xdev-roadmap";
  const bar = document.querySelector<HTMLElement>("[data-task-state]");
  const count = document.querySelector<HTMLElement>("[data-task-count]");
  let saved: string[] = [];
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    if (Array.isArray(stored)) saved = stored.filter((id): id is string => typeof id === "string");
  } catch {
    // No storage, or something else under the key: start with nothing ticked.
  }
  for (const task of tasks) task.checked = saved.includes(task.dataset.task ?? "");

  const paint = () => {
    const done = tasks.filter((task) => task.checked).length;
    for (const week of document.querySelectorAll<HTMLElement>("section.xs-week")) {
      const own = [...week.querySelectorAll<HTMLInputElement>("input[data-task]")];
      const ticked = own.filter((task) => task.checked).length;
      const all = own.length > 0 && ticked === own.length;
      week.toggleAttribute("data-done", all);
      // The week's row on the map: started, done, and how far.
      const row = document.querySelector<HTMLElement>(`[data-map-week="${week.id}"]`);
      if (!row) continue;
      row.toggleAttribute("data-done", all);
      row.toggleAttribute("data-doing", ticked > 0 && !all);
      const label = row.querySelector<HTMLElement>("[data-map-count]");
      if (label) label.textContent = (label.dataset.template ?? "").replace("{done}", String(ticked)).replace("{total}", String(own.length));
    }
    bar?.style.setProperty("--done", (done / tasks.length).toFixed(3));
    if (count) count.textContent = (count.dataset.template ?? "").replace("{done}", String(done)).replace("{total}", String(tasks.length));
  };
  const keep = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(tasks.filter((task) => task.checked).map((task) => task.dataset.task)));
    } catch {
      // Private mode: the ticks last for this page only.
    }
  };
  for (const task of tasks) {
    task.addEventListener("change", () => {
      keep();
      paint();
    });
  }
  document.querySelector<HTMLButtonElement>("[data-task-reset]")?.addEventListener("click", () => {
    for (const task of tasks) task.checked = false;
    keep();
    paint();
  });
  paint();
}

// The roadmap's map: a week opens in a drawer. The drawer shows the week's own section, moved in and put back
// on close, so its checkboxes are the same ones. A link to another week followed inside the open drawer swaps
// the section shown. Without <dialog>, or with a modifier key, a link just jumps.
{
  const drawer = document.querySelector<HTMLDialogElement>("dialog[data-drawer]");
  const slot = drawer?.querySelector<HTMLElement>("[data-drawer-body]");
  if (drawer && slot && typeof drawer.showModal === "function") {
    let shown: HTMLElement | null = null;
    let hold: HTMLElement | null = null;
    const restore = () => {
      if (shown && hold) hold.replaceWith(shown);
      shown = null;
      hold = null;
    };
    const show = (week: HTMLElement) => {
      restore();
      // The gap the section leaves keeps its size, so the page behind does not move.
      const gap = document.createElement("div");
      gap.style.blockSize = `${week.offsetHeight}px`;
      gap.style.marginBlockStart = getComputedStyle(week).marginBlockStart;
      week.replaceWith(gap);
      slot.append(week);
      shown = week;
      hold = gap;
      const title = week.querySelector("h2");
      if (title?.id) drawer.setAttribute("aria-labelledby", title.id);
      if (!drawer.open) drawer.showModal();
      drawer.scrollTop = 0;
    };
    const plain = (event: MouseEvent) => event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
    drawer.addEventListener("close", restore);
    drawer.addEventListener("click", (event) => {
      // A click on the dialog itself is a click on its backdrop: everything inside it is a child.
      if (event.target === drawer) {
        drawer.close();
        return;
      }
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#week-"]') : null;
      if (!link || !plain(event)) return;
      const week = document.getElementById(link.hash.slice(1))?.closest<HTMLElement>("section.xs-week");
      if (!week) return;
      event.preventDefault();
      if (week !== shown) show(week);
      else drawer.scrollTop = 0;
      // The link that was followed left with its section: put the focus back inside the dialog.
      drawer.querySelector<HTMLButtonElement>(".xs-drawer__bar button")?.focus();
    });
    for (const link of document.querySelectorAll<HTMLAnchorElement>("a[data-open]")) {
      link.addEventListener("click", (event) => {
        const week = document.getElementById(link.dataset.open ?? "");
        if (!week || drawer.open || !plain(event)) return;
        event.preventDefault();
        show(week);
      });
    }
  }
}
