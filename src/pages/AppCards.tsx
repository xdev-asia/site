import { Badge } from "@xdev-asia/ui";
import type { Content } from "../content/types";
import { Inline } from "../Rich";
import { HUNGI_SITE, hrefFor, type Lang } from "../routes";
import { More, Phone } from "../ui";

/**
 * The apps, as on the home page and the apps index: xEdge and Hungi as two product cards (xEdge leads to its
 * page here, Hungi to its own site, hungiai.com), then the two open-source projects for developers as smaller cards with their own links in the text.
 * `level` is the heading level of a card's title, to fit the page outline (h3 under an h2, h2 under the h1).
 */
export function AppCards({ c, lang, level }: { c: Content; lang: Lang; level: 2 | 3 }) {
  const apps = c.home.apps.items;
  const H = `h${level}` as "h2" | "h3";
  const Sub = `h${level + 1}` as "h3" | "h4";
  return (
    <>
      <div className="xs-products">
        <article className="xs-product" data-spot data-app="xedge">
          <div className="xs-product__text">
            <p className="xs-product__id">
              <img src="/assets/apps/xedge/icon.webp" alt="" width={48} height={48} loading="lazy" />
              <span translate="no">{apps.xedge.label}</span>
            </p>
            <H>{apps.xedge.title}</H>
            <p>
              <Inline text={apps.xedge.body} />
            </p>
            {apps.xedge.status ? (
              <p className="xs-product__status">
                <Badge status="new">{apps.xedge.status}</Badge>
              </p>
            ) : null}
            <More href={hrefFor("xedge", lang)}>{apps.xedge.cta}</More>
          </div>
          <div className="xs-product__art xs-product__art--phone">
            <Phone src={`/assets/apps/xedge/screen-home-${lang}.webp`} alt={c.xedge.heroAlt} height={1564} />
          </div>
        </article>

        <article className="xs-product" data-spot data-app="hungi">
          <div className="xs-product__text">
            <p className="xs-product__id">
              <img src="/assets/hungi/icon.png" alt="" width={48} height={48} loading="lazy" />
              <span translate="no">{apps.sayitok.label}</span>
            </p>
            <H>{apps.sayitok.title}</H>
            <p>
              <Inline text={apps.sayitok.body} />
            </p>
            {apps.sayitok.status ? (
              <p className="xs-product__status">
                <Badge status="new">{apps.sayitok.status}</Badge>
              </p>
            ) : null}
            <More href={HUNGI_SITE[lang]} external>
              {apps.sayitok.cta}
            </More>
          </div>
          <div className="xs-product__art xs-product__art--scene">
            <img
              src="/assets/hungi/page/hero-768.webp"
              srcSet="/assets/hungi/page/hero-768.webp 768w, /assets/hungi/page/hero-1536.webp 1536w"
              sizes="(min-width: 1024px) 40vw, 100vw"
              alt={apps.sayitok.alt ?? ""}
              width={1536}
              height={1024}
              loading="lazy"
              decoding="async"
            />
          </div>
        </article>
      </div>

      <Sub className="xs-kicker xs-tools-title">{c.home.apps.toolsTitle}</Sub>
      <div className="xs-tools">
        <article className="xs-tool" data-spot>
          <img src="/assets/brand/systems/xdev-ui-icon.svg" alt="" width={40} height={40} loading="lazy" />
          <div>
            <H>{apps.ui.title}</H>
            <p>
              <Inline text={apps.ui.body} />
            </p>
          </div>
        </article>
        <article className="xs-tool" data-spot>
          <img className="xs-tool__plain" src="/assets/icons/python.svg" alt="" width={40} height={40} loading="lazy" />
          <div>
            <H>{apps.ml.title}</H>
            <p>
              <Inline text={apps.ml.body} />
            </p>
          </div>
        </article>
      </div>
    </>
  );
}
