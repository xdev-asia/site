import { Container } from "@xdev-asia/ui";
import type { Content } from "../content/types";
import type { Lang } from "../routes";
import { AppCards } from "./AppCards";

/** The apps index, at /apps/: every product on one page, each leading to its own page or repository. */
export function Apps({ c, lang }: { c: Content; lang: Lang }) {
  return (
    <section className="xs-section xs-page-top" aria-labelledby="apps-h">
      <Container>
        <header className="xs-head">
          <h1 id="apps-h">{c.apps.title}</h1>
          <p className="xs-lede">{c.apps.lede}</p>
        </header>
        <AppCards c={c} lang={lang} level={2} />
      </Container>
    </section>
  );
}
