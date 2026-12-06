import { Button, Container } from "@xdev-asia/ui";
import type { Content } from "../content/types";
import { hrefFor, type Lang } from "../routes";

export function NotFound({ c, lang }: { c: Content; lang: Lang }) {
  return (
    <section className="xs-section xs-page-top" aria-labelledby="nf-h">
      <Container size="md">
        <header className="xs-head">
          <h1 id="nf-h">{c.notFound.title}</h1>
          <p className="xs-lede">{c.notFound.body}</p>
        </header>
        <Button href={hrefFor("home", lang)} variant="primary">
          {c.notFound.home}
        </Button>
      </Container>
    </section>
  );
}
