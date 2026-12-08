import { BrandMark, Button, Container, Icon } from "@xdev-asia/ui";
import type { ReactNode } from "react";
import type { Content } from "./content/types";
import { HUNGI_SITE, hrefFor, type Lang, type PageName } from "./routes";

export const MAIL = "mailto:duy@xdev.asia";

interface FrameProps {
  c: Content;
  lang: Lang;
  /** The page shown, or null on the not-found page. */
  page: PageName | null;
  children: ReactNode;
}

/** Which nav word is the current place: a product page lights up "Apps". */
const SECTION: Partial<Record<PageName, "apps" | "brand" | "support" | "research">> = {
  apps: "apps",
  xedge: "apps",
  "xedge-model": "apps",
  "xedge-dataset": "apps",
  brand: "brand",
  support: "support",
  "delete-account": "support",
  roadmap: "research",
};

/**
 * Every page: the bar (brand, one row of nav words, language, theme), main, the contact band and the footer.
 * The bar is a pill that floats over the page: clear glass at the top, a solid surface with a shadow once the page scrolls.
 * Below 960px the nav words move into a <details> menu, which needs no script to open.
 */
export function Frame({ c, lang, page, children }: FrameProps) {
  const home = hrefFor("home", lang);
  const sec = (id: string) => `${home}#${id}`;
  const other: Lang = lang === "en" ? "vi" : "en";
  const current = page ? SECTION[page] : undefined;
  const words: { key: string; href: string; label: string }[] = [
    { key: "apps", href: hrefFor("apps", lang), label: c.nav.apps },
    { key: "work", href: sec("work"), label: c.nav.work },
    { key: "writing", href: sec("writing"), label: c.nav.writing },
    { key: "research", href: hrefFor("roadmap", lang), label: c.nav.research },
    { key: "brand", href: hrefFor("brand", lang), label: c.nav.brand },
    { key: "support", href: hrefFor("support", lang), label: c.nav.support },
  ];
  const links = (className: string) =>
    words.map((w) => (
      <a key={w.key} className={className} href={w.href} aria-current={w.key === current ? "page" : undefined}>
        {w.label}
      </a>
    ));
  return (
    <>
      <a className="xs-skip" href="#top">
        {c.nav.skip}
      </a>
      <header className="xs-header">
        <Container className="xs-bar">
          <a className="xs-brand" href={home} aria-label={c.nav.home} translate="no">
            <BrandMark variant="lockup" size={28} />
          </a>
          <nav className="xs-nav" aria-label={c.nav.main}>
            {links("xs-nav__link")}
          </nav>
          <div className="xs-actions">
            <a className="xs-lang" href={hrefFor(page ?? "home", other)} hrefLang={other} lang={other}>
              <Icon name="globe" size={18} />
              <span>{c.nav.otherLang}</span>
            </a>
            <button className="xs-theme" type="button" data-theme-toggle aria-label={c.nav.theme} title={c.nav.theme}>
              <Icon name="sun" size={18} className="xs-theme__sun" />
              <Icon name="moon" size={18} className="xs-theme__moon" />
            </button>
            <details className="xs-menu" data-menu>
              <summary aria-label={c.nav.menu}>
                <Icon name="menu" size={20} className="xs-menu__open" />
                <Icon name="close" size={20} className="xs-menu__close" />
              </summary>
              <nav className="xs-menu__panel" aria-label={c.nav.menu}>
                {links("xs-menu__link")}
              </nav>
            </details>
          </div>
        </Container>
      </header>

      <main id="top" tabIndex={-1}>
        {children}
      </main>

      <footer className="xs-footer">
        <section className="xs-contact" id="contact" aria-labelledby="contact-h">
          <Container className="xs-contact__in">
            <div>
              <h2 id="contact-h">{c.home.close.title}</h2>
              <p>{c.home.close.line}</p>
            </div>
            <Button href={MAIL} variant="primary" icon="mail">
              {c.nav.email}
            </Button>
          </Container>
        </section>
        <Container>
          <div className="xs-footer__grid">
            <div className="xs-footer__about">
              <a className="xs-brand" href={home} aria-label={c.nav.home} translate="no">
                <BrandMark variant="lockup" size={24} />
              </a>
              <p>{c.footer.lede}</p>
            </div>
            <nav className="xs-footer__cols" aria-label={c.nav.footer}>
              <div>
                <h3>{c.footer.appsTitle}</h3>
                <ul>
                  <li>
                    <a href={hrefFor("xedge", lang)}>xEdge</a>
                  </li>
                  <li>
                    <a href={HUNGI_SITE[lang]}>Hungi</a>
                  </li>
                  <li>
                    <a href="https://ui.xdev.asia">xDev UI</a>
                  </li>
                  <li>
                    <a href="https://github.com/tdduydev/ml-nhin-la-hieu" lang="vi">
                      ML nhìn là hiểu
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h3>{c.footer.xdevTitle}</h3>
                <ul>
                  <li>
                    <a href={hrefFor("roadmap", lang)}>{c.nav.research}</a>
                  </li>
                  <li>
                    <a href={hrefFor("brand", lang)}>{c.nav.brand}</a>
                  </li>
                  <li>
                    <a href={hrefFor("support", lang)}>{c.nav.support}</a>
                  </li>
                  <li>
                    <a href={hrefFor("delete-account", lang)}>{c.nav.deleteAccount}</a>
                  </li>
                  <li>
                    <a href={hrefFor("privacy", lang)}>{c.nav.privacy}</a>
                  </li>
                  <li>
                    <a href={hrefFor("terms", lang)}>{c.nav.terms}</a>
                  </li>
                </ul>
              </div>
              <div>
                <h3>{c.footer.contactTitle}</h3>
                <ul>
                  <li>
                    <a href={MAIL}>duy@xdev.asia</a>
                  </li>
                  <li>
                    <a href="https://github.com/tdduydev">GitHub</a>
                  </li>
                  <li>
                    <a href="https://www.linkedin.com/in/duydev">LinkedIn</a>
                  </li>
                  <li>
                    <a href="https://www.facebook.com/duydev/">Facebook</a>
                  </li>
                </ul>
              </div>
            </nav>
          </div>
          <p className="xs-footer__legal">
            <span>© 2026 xDev</span>
            <span>{c.footer.trademarks}</span>
          </p>
        </Container>
      </footer>
    </>
  );
}
