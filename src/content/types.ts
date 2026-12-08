/**
 * A paragraph (string), a bullet list, or a paragraph with a stable anchor id (linked from outside,
 * for example a licence credit). Text may hold links as [label](url) and **bold**.
 */
export type Block = string | { list: string[] } | { id: string; text: string };

export interface Section {
  id: string;
  title: string;
  blocks: Block[];
}

export interface Doc {
  title: string;
  /** Short line under the title: what the page covers and its effective date. */
  stamp: string;
  summary: string;
  sections: Section[];
}

/** The brand page: the logo, the marks of the sub-systems, colours and rules. File paths and colour values live in pages/Brand.tsx. */
export interface BrandContent {
  eyebrow: string;
  title: string;
  lede: string;
  logoTitle: string;
  versions: Record<"icon" | "blue" | "lit" | "flat" | "tile", { name: string; body: string }>;
  /** Label of a download link. */
  download: string;
  systemsTitle: string;
  systemsIntro: string;
  /** `body`: what the system is. `shape`: what stands on the agent side of its mark. */
  systems: Record<"xdev" | "ui", { body: string; shape: string }>;
  colourTitle: string;
  colours: Record<"blue" | "orange" | "you" | "agent" | "ground" | "core", { name: string; use: string }>;
  typeTitle: string;
  type: string[];
  rulesTitle: string;
  rules: string[];
  filesTitle: string;
  files: string[];
}

/** A link with its words. */
export interface Link {
  label: string;
  href: string;
}

/** The home page: hero, apps (the centrepiece), work, personas, writing, close. */
export interface HomeContent {
  /** The h1: who, and what he does. */
  title: string;
  /** The line under the h1: the hard fact and what xDev does. */
  lead: string;
  /** The quiet line under the buttons. */
  proof: string;
  apps: {
    title: string;
    /** The grey second sentence of the heading. */
    more: string;
    /** One card per app: its name, a verb-and-object title and one or two sentences (links allowed). */
    /** `status`: where the app is available, in a few words. `cta`: the words of the link to its page. `alt`: what the card's picture shows. */
    items: Record<"xedge" | "sayitok" | "ui" | "ml", { title: string; body: string; label: string; status?: string; cta?: string; alt?: string }>;
    /** The small heading over the developer tools, under the two product cards. */
    toolsTitle: string;
  };
  work: {
    title: string;
    body: string;
    link: Link;
    portraitAlt: string;
    /** Proof figures from the brief, each with its line (the counter-rolls moment). */
    figures: { value: string; label: string }[];
  };
  personas: {
    title: string;
    more: string;
    items: { name: string; role: string; alt: string }[];
  };
  writing: {
    title: string;
    body: string;
    items: { title: string; source: string; href: string }[];
    photoAlt: string;
  };
  close: { title: string; line: string };
}

/** A short heading with one or two sentences under it. */
export interface Fact {
  title: string;
  body: string;
}

/**
 * The product page of xEdge (pages/XEdge.tsx). Store links live in content/stores.ts, picture files in the page.
 * Every statement here comes from the app's repository and store listings; prices are never printed
 * (they differ by store and region).
 */
export interface XEdgeContent {
  /** The h1: the name and what the app is. */
  name: string;
  lead: string;
  /** Three short facts under the lead. */
  chips: string[];
  heroAlt: string;
  get: {
    /** The label of the App Store link, once its address is known (content/stores.ts). */
    ios: string;
    /** The words shown without a link while the App Store address is not known. */
    iosNoLink: string;
    android: string;
    /** One line under the buttons: the release state on each store. */
    note: string;
  };
  local: { title: string; body: string; items: Fact[] };
  screens: { title: string; note: string; items: { key: "chat" | "notebook" | "settings"; caption: string; alt: string }[] };
  /** `model`: the words of the link to the page about the fine-tuned model. */
  tools: { title: string; body: string; items: Fact[]; model: string };
  optional: { title: string; body: string; items: Fact[] };
  privacy: { title: string; body: string; points: string[]; policy: string; support: string };
  plans: { title: string; body: string; plans: { name: string; kind: string; lines: string[] }[]; note: string };
  /** How to join the Android closed test: numbered steps (links allowed in each `body`), then one note. */
  android: { title: string; body: string; steps: { title: string; body: string }[]; note: string };
  requirements: { title: string; items: { term: string; value: string }[] };
  /** The last part: where to get the app, and the contact address (links allowed in `body`). */
  contact: { title: string; body: string };
}

/**
 * The page of the model fine-tuned for xEdge (pages/XEdgeModel.tsx) and its dataset browser (pages/XEdgeDataset.tsx).
 * The figures and the sample conversations live in the pages; they come from eval/results in xdev-asia/xedge-model.
 */
export interface XEdgeModelContent {
  kicker: string;
  /** The h1. */
  title: string;
  lead: string;
  chips: string[];
  links: { model: string; dataset: string; code: string; browse: string };
  results: {
    title: string;
    body: string;
    /** Column headings: setup, right tool, right tool and arguments, time for the 61 requests. */
    columns: [string, string, string, string];
    /** The name of each setup, in the order of RESULTS in the page. */
    setups: [string, string, string, string];
    /** What the figures do not show. */
    caveats: string[];
  };
  how: { title: string; body: string; items: Fact[] };
  samples: { title: string; body: string };
  limits: { title: string; body: string; points: string[] };
  /** The dataset browser. `count`, `page` and `offered` hold {n} and {total}, filled in by src/dataset.ts. */
  browser: {
    title: string;
    lead: string;
    /** Shown in place of the browser when script is off. */
    noscript: string;
    back: string;
    tabTrain: string;
    tabTest: string;
    search: string;
    searchHint: string;
    language: string;
    all: string;
    vietnamese: string;
    english: string;
    tool: string;
    noTool: string;
    loading: string;
    error: string;
    empty: string;
    count: string;
    page: string;
    prev: string;
    next: string;
    toolCall: string;
    result: string;
    offered: string;
    context: string;
    testNote: string;
    request: string;
    expected: string;
    total: string;
    none: string;
    or: string;
    /** The short name of each setup over its column of the test table, in the order of `results.setups`. */
    runs: [string, string, string, string];
  };
}

/** A free course in the roadmap. Its name, maker and address live in pages/Roadmap.tsx (COURSES). */
export type CourseId =
  | "intro-llm"
  | "hf-llm"
  | "prompt-eng"
  | "vllm"
  | "serving"
  | "vector-db"
  | "zoomcamp"
  | "agents-beginners"
  | "agentic-ng"
  | "mcp-dlai"
  | "anthropic-academy"
  | "hf-mcp"
  | "celery"
  | "owasp-llm"
  | "quality-safety"
  | "eval-agents"
  | "llmops-testing"
  | "llmops"
  | "otel-genai"
  | "langfuse-otel"
  | "berkeley";

/** One week (or a span of weeks) of the roadmap. Text may hold [label](url) and **bold**. */
export interface RoadmapWeek {
  /** The anchor id: "week-0", "week-1"... */
  id: string;
  /** The week's number as printed: "0", "11–12". */
  week: string;
  title: string;
  /** What the week is for, in one or two sentences. */
  goal: string;
  /** What the week takes from earlier weeks, with [week N](#week-N) links. Read after the label `from`. */
  from?: string;
  /** The address of this week's video in the series, once there is one. */
  video?: string;
  courses: CourseId[];
  optional?: CourseId[];
  /** The hands-on tasks: one checkbox each. */
  lab: string[];
  /** The result to have at the end of the week, in a few words for the overview table. */
  output: string;
  /** How to know the week is done. */
  done: string;
}

/** The self-study roadmap for LLM, RAG and agents (pages/Roadmap.tsx), under AI Research. */
export interface RoadmapContent {
  kicker: string;
  /** The h1. */
  title: string;
  stamp: string;
  summary: string;
  how: { title: string; points: string[] };
  /**
   * The weeks as a map: `heads` name its three columns (courses, week, result), `legend` its marks, and
   * `phases` group the weeks (by week id) under a name. `lede` says how to use it.
   */
  overview: {
    title: string;
    lede: string;
    heads: [string, string, string];
    legend: { required: string; done: string };
    phases: { title: string; weeks: string[] }[];
  };
  /**
   * `progress` and `mapCount` hold {done} and {total}, filled in by the page's script; `mapLab` holds {total} and
   * is what the map shows before the script runs. `close` is the button of the week's drawer. `lessons` holds {n}, the number of lessons listed under a course; `lessonsPlain` is said when none of them has an address of its own. `from` starts the line on what a week reuses; `prev` and `next` name the links to the weeks beside it; `video` is the text of the link to a week's video.
   */
  labels: {
    week: string;
    courses: string;
    optional: string;
    lab: string;
    done: string;
    none: string;
    progress: string;
    reset: string;
    mapLab: string;
    mapCount: string;
    close: string;
    from: string;
    prev: string;
    next: string;
    video: string;
    lessons: string;
    lessonsPlain: string;
  };
  weeks: RoadmapWeek[];
  notes: { title: string; points: string[] };
}

export interface Content {
  /** `image`: a page's own share picture (a path on this site; 1200 x 750 unless `imageSize` says otherwise); the others share the site's. */
  meta: Record<"home" | "apps" | "xedge" | "xedge-model" | "xedge-dataset" | "brand" | "terms" | "privacy" | "support" | "delete-account" | "roadmap" | "notFound", { title: string; description: string; image?: string; imageSize?: [number, number] }>;
  nav: {
    skip: string;
    menu: string;
    main: string;
    apps: string;
    work: string;
    personas: string;
    writing: string;
    brand: string;
    terms: string;
    privacy: string;
    support: string;
    deleteAccount: string;
    legal: string;
    contents: string;
    /** The link to the other language, written in that language. */
    otherLang: string;
    /** The main action, word for word in the nav, the hero and the close. */
    email: string;
    /** The hero's main action, to the apps. */
    seeApps: string;
    /** The nav word for the roadmap, the one page under AI Research. */
    research: string;
    /** The action on the home page's roadmap block. */
    seeRoadmap: string;
    home: string;
    /** The button that flips the light and dark themes. */
    theme: string;
    /** Accessible name of the footer's link columns. */
    footer: string;
  };
  home: HomeContent;
  brand: BrandContent;
  /** The apps index: every product on one page. */
  apps: { title: string; lede: string };
  xedge: XEdgeContent;
  xedgeModel: XEdgeModelContent;
  terms: Doc;
  privacy: Doc;
  support: Doc;
  /** Say It OK (and any app with an account): how to delete the account and its data, with or without the app. */
  "delete-account": Doc;
  /** AI Research: a free self-study roadmap for LLM, RAG and agents. */
  roadmap: RoadmapContent;
  notFound: { title: string; body: string; home: string };
  footer: {
    /** One plain line beside the logo. */
    lede: string;
    appsTitle: string;
    xdevTitle: string;
    contactTitle: string;
    /** Product names are trademarks of their owners (the real icons). */
    trademarks: string;
  };
}
