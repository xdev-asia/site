import { Button, Container } from "@xdev-asia/ui";
import type { Content } from "../content/types";
import { MAIL } from "../Frame";
import { hrefFor, type Lang } from "../routes";
import { More, Section } from "../ui";
import { AppCards } from "./AppCards";

/*
  The home page. Who Duy is and what xDev makes come first, in one dark stage with the glass x behind the text
  and the portrait standing in front of it, the three figures as proof under them; then the apps, the
  centrepiece: xEdge and Hungi as product cards that lead to their pages, the developer projects under them.
  Platform work, the roadmap under AI Research, the personas and the writing follow, each a short part.
  The pictures in assets/art are decoration: empty alt, and nothing in them carries meaning the text lacks.
  The contact band and the footer are the frame's (Frame.tsx).
*/
export function Home({ c, lang }: { c: Content; lang: Lang }) {
  const h = c.home;
  return (
    <>
      <section className="xs-hero xs-hero--home" aria-labelledby="hero-h" data-parallax>
        <img
          className="xs-hero__art"
          src="/assets/art/ribbons-1536.webp"
          srcSet="/assets/art/ribbons-768.webp 768w, /assets/art/ribbons-1536.webp 1536w"
          sizes="(min-width: 960px) 72vw, 100vw"
          alt=""
          width={1536}
          height={1024}
          fetchPriority="high"
          decoding="async"
        />
        <Container className="xs-hero__in">
          <div className="xs-hero__text">
            <h1 id="hero-h">{h.title}</h1>
            <p className="xs-hero__lead">{h.lead}</p>
            <div className="xs-actions-row">
              <Button href="#apps" variant="primary">
                {c.nav.seeApps}
              </Button>
              <Button href={MAIL} icon="mail">
                {c.nav.email}
              </Button>
            </div>
            <p className="xs-hero__proof">{h.proof}</p>
          </div>
          <div className="xs-hero__portrait" data-tilt>
            <img src="/assets/duy/portrait.jpg" alt={h.work.portraitAlt} width={800} height={1000} decoding="async" />
          </div>
        </Container>
        <Container>
          <dl className="xs-figures">
            {h.work.figures.map((f) => (
              <div key={f.value}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <Section id="apps" title={h.apps.title} more={h.apps.more} tone="panel">
        <AppCards c={c} lang={lang} level={3} />
      </Section>

      <section className="xs-section" id="work" aria-labelledby="work-h">
        <Container className="xs-split xs-split--art">
          <div>
            <header className="xs-head">
              <h2 id="work-h">{h.work.title}</h2>
            </header>
            <div className="xs-prose-row">
              <p className="xs-lede">{h.work.body}</p>
              <More href={h.work.link.href} external>
                {h.work.link.label}
              </More>
            </div>
          </div>
          <div className="xs-plate" data-reveal>
            <img
              src="/assets/art/blocks-1536.webp"
              srcSet="/assets/art/blocks-768.webp 768w, /assets/art/blocks-1536.webp 1536w"
              sizes="(min-width: 960px) 50vw, 100vw"
              alt=""
              width={1536}
              height={1024}
              loading="lazy"
              decoding="async"
            />
          </div>
        </Container>
      </section>

      <section className="xs-section" id="research" aria-labelledby="research-h">
        <Container>
          <div className="xs-teaser" data-reveal>
            <img
              className="xs-teaser__art"
              src="/assets/art/steps-1536.webp"
              srcSet="/assets/art/steps-768.webp 768w, /assets/art/steps-1536.webp 1536w"
              sizes="(min-width: 960px) 60vw, 100vw"
              alt=""
              width={1536}
              height={1024}
              loading="lazy"
              decoding="async"
            />
            <div className="xs-teaser__text">
              <p className="xs-kicker">{c.roadmap.kicker}</p>
              <h2 id="research-h">{c.roadmap.title}</h2>
              <p className="xs-teaser__stamp">{c.roadmap.stamp}</p>
              <p className="xs-teaser__sum">{c.roadmap.summary}</p>
              <div className="xs-actions-row">
                <Button href={hrefFor("roadmap", lang)} variant="primary">
                  {c.nav.seeRoadmap}
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Section id="personas" title={h.personas.title} more={h.personas.more} tone="panel">
        <ul className="xs-personas">
          {h.personas.items.map((p, i) => (
            <li key={p.name} data-tilt data-reveal>
              <img src={`/assets/duy/persona-${i + 1}.jpg`} alt={p.alt} width={344} height={405} loading="lazy" decoding="async" />
              <div className="xs-personas__cap">
                <p className="xs-personas__name">{p.name}</p>
                <p className="xs-personas__role">{p.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <section className="xs-section" id="writing" aria-labelledby="writing-h">
        <Container className="xs-split">
          <div>
            <header className="xs-head">
              <h2 id="writing-h">{h.writing.title}</h2>
              <p className="xs-lede">{h.writing.body}</p>
            </header>
            <ul className="xs-rows">
              {h.writing.items.map((w) => (
                <li key={w.href}>
                  <a href={w.href} rel="noopener">
                    <span className="xs-rows__name">{w.title}</span>
                    <span className="xs-rows__value">{w.source}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="xs-split__photo">
            <img src="/assets/duy/portrait-casual.jpg" alt={h.writing.photoAlt} width={800} height={1000} loading="lazy" decoding="async" />
          </div>
        </Container>
      </section>
    </>
  );
}
