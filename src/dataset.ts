/*
  The dataset browser of /apps/xedge/model/dataset/ (pages/XEdgeDataset.tsx prints its frame and its words).
  Loads one JSON file from this site, then filters and pages 3,000 conversations in the browser; nothing the
  visitor types leaves the page. Text is always set as text, never as HTML.
*/

type Message = ["u" | "a", string] | ["c", string, Record<string, unknown>, unknown];
interface Conversation {
  s: number;
  t: number;
  m: Message[];
}
interface Run {
  label: string;
  summary: { cases: number; args_ok: number };
  /** By case id: right tool, right arguments, what the model wrote. */
  rows: Record<string, [boolean, boolean, string]>;
}
interface Data {
  systems: string[];
  tools: { name: string; description: string }[];
  toolsets: number[][];
  conversations: Conversation[];
  cases: { id: string; user: string; tool: string | string[] | null }[];
  runs: Run[];
}
interface Row extends Conversation {
  id: number;
  calls: string[];
  text: string;
  lang: "en" | "vi";
}

const PAGE_SIZE = 20;

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className?: string, text?: string): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));

const argsOf = (args: Record<string, unknown>) =>
  Object.entries(args ?? {})
    .map(([key, value]) => `${key}: ${JSON.stringify(value)}`)
    .join(", ");

export async function startDataset(root: HTMLElement): Promise<void> {
  const labels = JSON.parse(root.dataset.labels ?? "{}") as Record<string, string> & { runs: string[] };
  const find = <T extends HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  const count = find("[data-count]");
  const number = new Intl.NumberFormat(document.documentElement.lang);

  let data: Data;
  try {
    const response = await fetch(root.dataset.src!);
    if (!response.ok) throw new Error(String(response.status));
    data = (await response.json()) as Data;
  } catch {
    count.textContent = labels.error;
    return;
  }

  const rows: Row[] = data.conversations.map((c, i) => ({
    ...c,
    id: i + 1,
    calls: c.m.filter((m) => m[0] === "c").map((m) => m[1]),
    text: c.m
      .map((m) => (m[0] === "c" ? `${m[1]} ${JSON.stringify(m[2])} ${JSON.stringify(m[3])}` : m[1]))
      .join("\n")
      .toLowerCase(),
    // The English system prompt is the only one that starts with these words.
    lang: data.systems[c.s].startsWith("You are") ? "en" : "vi",
  }));

  /** `tool`: null for any, "" for conversations without a call, otherwise a tool's name. */
  const state: { query: string; lang: string; tool: string | null; page: number } = { query: "", lang: "", tool: null, page: 0 };

  // ---------------------------------------------------------------- the tool filter
  const tools = find("[data-tools]");
  const counts = new Map(data.tools.map((t) => [t.name, 0]));
  let without = 0;
  for (const row of rows) {
    if (!row.calls.length) without++;
    for (const name of row.calls) counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  const addTool = (key: string, label: string, n: number) => {
    const button = el("button");
    button.type = "button";
    button.dataset.key = key;
    button.setAttribute("aria-pressed", "false");
    button.append(el("span", undefined, label), el("span", undefined, number.format(n)));
    button.addEventListener("click", () => {
      state.tool = state.tool === key ? null : key;
      state.page = 0;
      update();
    });
    tools.append(button);
  };
  [...counts.entries()].sort((a, b) => b[1] - a[1]).forEach(([name, n]) => addTool(name, name, n));
  addTool("", labels.noTool, without);

  // ---------------------------------------------------------------- one conversation
  function card(row: Row): HTMLElement {
    const box = el("article", "xs-chat");
    const head = el("p", "xs-chat__head");
    head.append(
      el("span", undefined, `#${row.id} · ${row.lang === "en" ? labels.english : labels.vietnamese}`),
      el("span", undefined, fill(labels.offered, { n: data.toolsets[row.t].length })),
    );
    box.append(head);
    for (const m of row.m) {
      if (m[0] === "c") {
        const call = el("div", "xs-chat__call");
        const line = el("p");
        line.append(el("b", undefined, m[1]), `(${argsOf(m[2])})`);
        call.append(el("p", "xs-kicker", labels.toolCall), line);
        if (m[3] != null) call.append(el("p", "xs-kicker", labels.result), el("p", "xs-chat__result", JSON.stringify(m[3])));
        box.append(call);
      } else {
        const message = el("p", "xs-chat__msg");
        message.dataset.from = m[0] === "u" ? "user" : "model";
        message.lang = row.lang;
        message.append(el("span", undefined, m[1]));
        box.append(message);
      }
    }
    const context = el("details", "xs-chat__context");
    context.append(el("summary", undefined, labels.context));
    context.addEventListener("toggle", () => {
      if (context.childElementCount > 1) return;
      const offered = data.toolsets[row.t].map((i) => `${data.tools[i].name}: ${data.tools[i].description}`).join("\n");
      context.append(el("pre", undefined, data.systems[row.s]), el("pre", undefined, offered));
    });
    box.append(context);
    return box;
  }

  // ---------------------------------------------------------------- the list
  const list = find("[data-list]");
  const page = find("[data-page]");
  const prev = find<HTMLButtonElement>("[data-prev]");
  const next = find<HTMLButtonElement>("[data-next]");

  function update(): void {
    const query = state.query.trim().toLowerCase();
    const hits = rows.filter(
      (row) =>
        (!state.lang || row.lang === state.lang) &&
        (state.tool === null || (state.tool === "" ? !row.calls.length : row.calls.includes(state.tool))) &&
        (!query || row.text.includes(query)),
    );
    const pages = Math.max(1, Math.ceil(hits.length / PAGE_SIZE));
    state.page = Math.min(state.page, pages - 1);
    list.replaceChildren(...hits.slice(state.page * PAGE_SIZE, (state.page + 1) * PAGE_SIZE).map(card));
    if (!hits.length) list.append(el("p", "xs-data__empty", labels.empty));
    count.textContent = fill(labels.count, { n: number.format(hits.length), total: number.format(rows.length) });
    page.textContent = fill(labels.page, { n: state.page + 1, total: pages });
    prev.disabled = state.page === 0;
    next.disabled = state.page >= pages - 1;
    for (const button of tools.querySelectorAll("button")) {
      button.setAttribute("aria-pressed", String(state.tool !== null && button.dataset.key === state.tool));
    }
  }

  const turn = (by: number) => {
    state.page += by;
    update();
    root.scrollIntoView({ block: "start" });
  };
  prev.addEventListener("click", () => turn(-1));
  next.addEventListener("click", () => turn(1));
  find<HTMLInputElement>("[data-search]").addEventListener("input", (event) => {
    state.query = (event.target as HTMLInputElement).value;
    state.page = 0;
    update();
  });
  find<HTMLSelectElement>("[data-lang]").addEventListener("change", (event) => {
    state.lang = (event.target as HTMLSelectElement).value;
    state.page = 0;
    update();
  });

  // ---------------------------------------------------------------- the test set
  const runNames = labels.runs;
  const head = el("tr");
  head.append(el("th", undefined, labels.request), el("th", undefined, labels.expected));
  data.runs.forEach((run, i) => head.append(el("th", "xs-num", runNames[i] ?? run.label)));
  const total = el("tr");
  total.dataset.ours = "";
  total.append(el("th", undefined, labels.total), el("td"));
  for (const run of data.runs) total.append(el("td", "xs-num", `${run.summary.args_ok} / ${run.summary.cases}`));
  const body: HTMLElement[] = [total];
  for (const item of data.cases) {
    const row = el("tr", "xs-data__case");
    const want = item.tool == null ? labels.none : ([] as string[]).concat(item.tool).join(` ${labels.or} `);
    const expected = el("td");
    expected.append(el("code", undefined, want));
    row.append(el("td", undefined, item.user), expected);
    const raw = el("tr", "xs-data__raw");
    raw.hidden = true;
    const cell = el("td");
    cell.colSpan = 2 + data.runs.length;
    data.runs.forEach((run, i) => {
      const r = run.rows[item.id];
      const [mark, state] = !r ? ["–", ""] : r[1] ? ["✓", "ok"] : r[0] ? ["~", "half"] : ["✗", "bad"];
      const td = el("td", "xs-num", mark);
      if (state) td.dataset.mark = state;
      row.append(td);
      if (r) cell.append(el("b", undefined, `${runNames[i] ?? run.label}: `), `${r[2] || "–"}\n\n`);
    });
    raw.append(cell);
    row.tabIndex = 0;
    const toggle = () => {
      raw.hidden = !raw.hidden;
    };
    row.addEventListener("click", toggle);
    row.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggle();
      }
    });
    body.push(row, raw);
  }
  const cases = find("[data-cases]");
  const thead = el("thead");
  thead.append(head);
  const tbody = el("tbody");
  tbody.append(...body);
  cases.replaceChildren(thead, tbody);

  // ---------------------------------------------------------------- tabs
  const tabs = [...root.querySelectorAll<HTMLButtonElement>("[data-tab]")];
  for (const tab of tabs) {
    tab.addEventListener("click", () => {
      for (const other of tabs) other.setAttribute("aria-selected", String(other === tab));
      for (const view of root.querySelectorAll<HTMLElement>("[data-view]")) view.hidden = view.dataset.view !== tab.dataset.tab;
    });
  }

  update();
}
