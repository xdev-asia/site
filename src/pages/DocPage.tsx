import { Container } from "@xdev-asia/ui";
import type { Doc } from "../content/types";
import { Blocks } from "../Rich";

/**
 * A long text page (terms, privacy, support, delete account). Google Play and the App Store link here, so it
 * keeps every section in full, with the same ids as ever (`/privacy/#xedge` is in store listings).
 * One readable column of about 68 characters; the contents stay beside it on a desktop and fold into a
 * <details> above the title on a phone. Only the layout is this file's: the words are content/*.ts.
 */
export function DocPage({ doc, contentsLabel }: { doc: Doc; contentsLabel: string }) {
  return (
    <section className="xs-doc" aria-labelledby="doc-h">
      <Container className="xs-doc__grid" size="lg">
        <nav className="xs-toc" aria-label={contentsLabel}>
          <details>
            <summary>{contentsLabel}</summary>
            <ol>
              {doc.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.title}</a>
                </li>
              ))}
            </ol>
          </details>
        </nav>
        <article className="xs-doc__body">
          <header className="xs-doc__head">
            <h1 id="doc-h">{doc.title}</h1>
            <p className="xs-doc__stamp">{doc.stamp}</p>
            <p className="xs-doc__summary">{doc.summary}</p>
          </header>
          {doc.sections.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
              <h2 id={`${s.id}-h`}>{s.title}</h2>
              <Blocks blocks={s.blocks} />
            </section>
          ))}
        </article>
      </Container>
    </section>
  );
}
