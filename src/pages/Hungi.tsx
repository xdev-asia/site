import { Badge, Button, Container } from "@xdev-asia/ui";
import type { CSSProperties, ReactNode } from "react";
import type { Content, HungiFeature } from "../content/types";
import { Inline } from "../Rich";
import { hrefFor, type Lang } from "../routes";
import { Checks, More, Section } from "../ui";

/*
  The product page of Hungi, at /app/hungi-ai/ (its first address, kept). Same words and pictures as before,
  in the site's new layout: a hero with the release state, what the app is, the four skills, four features
  that alternate picture and words, the course, the plans and the policy links.
  The app is not on a store yet: the page has no store button, only the line "coming soon".
*/

/** The pictures (drawn for this page, 3:2) and the mascot poses (the app's own files). */
const DIR = "/assets/hungi/page";

/** The four skills, always in this order, in the app's four skill colours (app/src/skills.ts): data, not theme. */
const SKILL_COLOURS = ["#ff6b5b", "#2f6bff", "#22c79a", "#ffc93c"];

/** A drawn scene: 768 and 1536 wide, the browser picks by the frame's width. */
function Scene({ name, alt, eager, sizes = "(min-width: 1024px) 50vw, 100vw" }: { name: string; alt: string; eager?: boolean; sizes?: string }) {
  return (
    <img
      src={`${DIR}/${name}-1536.webp`}
      srcSet={`${DIR}/${name}-768.webp 768w, ${DIR}/${name}-1536.webp 1536w`}
      sizes={sizes}
      alt={alt}
      width={1536}
      height={1024}
      loading={eager ? undefined : "lazy"}
      decoding="async"
    />
  );
}

/** The four skill colours as one band, as under a lesson in the app. */
function SkillBand() {
  return (
    <span className="xs-skillband" aria-hidden="true">
      {SKILL_COLOURS.map((c) => (
        <i key={c} style={{ background: c }} />
      ))}
    </span>
  );
}

/** One part of the page: the words beside its scene; stacked below 1024. Every second one is mirrored. */
function Feature({ id, f, picture, flip, children }: { id: string; f: HungiFeature; picture: string; flip?: boolean; children?: ReactNode }) {
  return (
    <section className="xs-section" id={id} aria-labelledby={`${id}-h`}>
      <Container className="xs-feature" data-flip={flip ? "" : undefined}>
        <div className="xs-feature__text">
          <h2 id={`${id}-h`}>{f.title}</h2>
          <p className="xs-lede">{f.body}</p>
          <Checks items={f.points.map((p, i) => <Inline key={i} text={p} />)} />
          {children}
        </div>
        <div className="xs-scene">
          <Scene name={picture} alt={f.alt} />
        </div>
      </Container>
    </section>
  );
}

export function Hungi({ c, lang }: { c: Content; lang: Lang }) {
  const h = c.hungi;
  return (
    <>
      <section className="xs-hero xs-hero--app xs-hero--scene" aria-labelledby="hungi-h">
        <Container className="xs-hero__in">
          <div className="xs-hero__text">
            <p className="xs-product__id">
              <img src="/assets/hungi/icon.png" alt="" width={56} height={56} />
              <Badge status="unchanged">{h.soon}</Badge>
            </p>
            <h1 id="hungi-h">{h.name}</h1>
            <p className="xs-method">
              <SkillBand />
              {h.method}
            </p>
            <p className="xs-hero__lead">{h.lead}</p>
            <div className="xs-actions-row">
              <Button href="#skills" variant="primary">
                {h.seeInside}
              </Button>
            </div>
          </div>
          <div className="xs-scene xs-hero__scene">
            <Scene name="hero" alt={h.heroAlt} eager />
          </div>
        </Container>
      </section>

      <section className="xs-section" id="about" aria-labelledby="about-h" data-tone="panel">
        <Container>
          <div className="xs-about">
            <header className="xs-head">
              <h2 id="about-h">{h.intro.title}</h2>
              <p className="xs-lede">{h.intro.body}</p>
            </header>
            <img className="xs-mascot" src={`${DIR}/hungi-hello.webp`} alt="" width={600} height={600} loading="lazy" decoding="async" />
          </div>
          <dl className="xs-facts xs-facts--dl xs-facts--3">
            {h.intro.facts.map((f) => (
              <div key={f.title}>
                <dt>{f.title}</dt>
                <dd>{f.body}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <Section id="skills" title={h.skills.title} lede={h.skills.body}>
        <div className="xs-scene xs-scene--wide">
          <Scene name="four-skills" alt={h.skills.alt} sizes="100vw" />
        </div>
        <ol className="xs-skills">
          {h.skills.items.map((s, i) => (
            <li key={s.name} style={{ "--skill": SKILL_COLOURS[i] } as CSSProperties}>
              <h3>{s.name}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
        <p className="xs-note">{h.skills.end}</p>
      </Section>

      <Feature id="call" f={h.call} picture="call" />
      <Feature id="lookup" f={h.lookup} picture="lookup" flip />
      <Feature id="play" f={h.play} picture="play" />

      <Feature id="course" f={h.path} picture="roadmap" flip>
        <ol className="xs-chips xs-chips--steps" aria-label={h.path.title}>
          {h.path.stages.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        <h3 className="xs-kicker">{h.path.packsTitle}</h3>
        <ul className="xs-chips">
          {h.path.packs.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </Feature>

      <Section id="plus" title={h.plus.title} lede={h.plus.body} tone="panel">
        <div className="xs-plans xs-plans--4">
          {h.plus.plans.map((p) => (
            <article key={p.name} className="xs-plan">
              <h3>{p.name}</h3>
              <p className="xs-plan__price">
                <span>{p.price}</span>
                {p.per ? <small>{p.per}</small> : null}
              </p>
              <Checks items={p.lines} />
            </article>
          ))}
        </div>
        <div className="xs-notes">
          {h.plus.notes.map((n, i) => (
            <p key={i} className="xs-note">
              <Inline text={n} />
            </p>
          ))}
        </div>
      </Section>

      <Section id="soon" title={h.more.title} lede={h.more.body}>
        <p className="xs-stores__plain">
          <img className="xs-ink" src="/assets/icons/apple.svg" alt="App Store" width={20} height={20} loading="lazy" />
          <img src="/assets/icons/android.svg" alt="Google Play" width={20} height={20} loading="lazy" />
          <span>{h.soon}</span>
        </p>
        <p className="xs-links">
          <More href={`${hrefFor("privacy", lang)}#sayitok`}>{h.more.privacy}</More>
          <More href={`${hrefFor("terms", lang)}#sayitok`}>{h.more.terms}</More>
          <More href={hrefFor("support", lang)}>{h.more.support}</More>
          <More href={hrefFor("delete-account", lang)}>{h.more.deleteAccount}</More>
        </p>
      </Section>
    </>
  );
}
