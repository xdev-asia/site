import { en } from "./content/en";
import { vi } from "./content/vi";
import type { Content } from "./content/types";
import { Frame } from "./Frame";
import { Apps } from "./pages/Apps";
import { Brand } from "./pages/Brand";
import { DocPage } from "./pages/DocPage";
import { Home } from "./pages/Home";
import { Hungi } from "./pages/Hungi";
import { NotFound } from "./pages/NotFound";
import { XEdge } from "./pages/XEdge";
import { XEdgeDataset } from "./pages/XEdgeDataset";
import { XEdgeModel } from "./pages/XEdgeModel";
import type { Lang, PageName } from "./routes";

export const CONTENT: Record<Lang, Content> = { en, vi };

/** One route's markup: the bar, main and the footer. scripts/routes.mjs renders it to HTML at build time. */
export function App({ lang, page }: { lang: Lang; page: PageName | null }) {
  const c = CONTENT[lang];
  return (
    <Frame c={c} lang={lang} page={page}>
      {page === "home" ? (
        <Home c={c} lang={lang} />
      ) : page === "apps" ? (
        <Apps c={c} lang={lang} />
      ) : page === "xedge" ? (
        <XEdge c={c} lang={lang} />
      ) : page === "xedge-model" ? (
        <XEdgeModel c={c} lang={lang} />
      ) : page === "xedge-dataset" ? (
        <XEdgeDataset c={c} lang={lang} />
      ) : page === "brand" ? (
        <Brand c={c} />
      ) : page === "hungi" ? (
        <Hungi c={c} lang={lang} />
      ) : page === null ? (
        <NotFound c={c} lang={lang} />
      ) : (
        <DocPage doc={c[page]} contentsLabel={c.nav.contents} />
      )}
    </Frame>
  );
}
