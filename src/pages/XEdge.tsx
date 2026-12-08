import { Button, Container, DescriptionList, Icon } from "@xdev-asia/ui";
import type { IconName } from "@xdev-asia/ui";
import type { Content, Fact } from "../content/types";
import { XEDGE_STORES } from "../content/stores";
import { Inline } from "../Rich";
import { hrefFor, type Lang } from "../routes";
import { Checks, More, Phone, Section } from "../ui";

/*
  The product page of xEdge, at /apps/xedge/. In order: what it is and where to get it; what runs on the
  device; three real screenshots; the tools; the connections that are off until the person turns them on;
  privacy; the plans (no prices: they differ by store and region); how to join the Android test; requirements; where to get it, once more.
  Store addresses come from content/stores.ts. While the App Store address is null, its line is plain text.
*/

const DIR = "/assets/apps/xedge";

/** Library icons for the four things that run on the device, in the order of `local.items`. */
const LOCAL_ICONS: IconName[] = ["chat", "file-text", "image", "activity"];

/** The App Store: a link once its address is known, otherwise the words alone. */
function Stores({ c, primary }: { c: Content; primary?: boolean }) {
  const x = c.xedge;
  return (
    <div className="xs-stores">
      <div className="xs-actions-row">
        {XEDGE_STORES.ios ? (
          <Button href={XEDGE_STORES.ios} variant={primary ? "primary" : "secondary"} rel="noopener">
            {x.get.ios}
          </Button>
        ) : (
          <p className="xs-stores__plain">
            <img className="xs-ink" src="/assets/icons/apple.svg" alt="" width={20} height={20} loading="lazy" />
            {x.get.iosNoLink}
          </p>
        )}
        <Button href="#android" variant={primary && !XEDGE_STORES.ios ? "primary" : "secondary"}>
          {x.get.android}
        </Button>
      </div>
      <p className="xs-stores__note">{x.get.note}</p>
    </div>
  );
}

function Facts({ items, icons, three }: { items: Fact[]; icons?: IconName[]; three?: boolean }) {
  return (
    <ul className={`xs-facts${three ? " xs-facts--3" : ""}`}>
      {items.map((f, i) => (
        <li key={f.title}>
          {icons?.[i] ? <Icon name={icons[i]} size={20} /> : null}
          <h3>{f.title}</h3>
          <p>{f.body}</p>
        </li>
      ))}
    </ul>
  );
}

export function XEdge({ c, lang }: { c: Content; lang: Lang }) {
  const x = c.xedge;
  return (
    <>
      <section className="xs-hero xs-hero--app" aria-labelledby="xedge-h">
        <Container className="xs-hero__in">
          <div className="xs-hero__text">
            <p className="xs-product__id">
              <img src={`${DIR}/icon.webp`} alt="" width={56} height={56} />
              <span translate="no">xEdge</span>
            </p>
            <h1 id="xedge-h">{x.name}</h1>
            <p className="xs-hero__lead">{x.lead}</p>
            <ul className="xs-chips">
              {x.chips.map((chip) => (
                <li key={chip}>{chip}</li>
              ))}
            </ul>
            <Stores c={c} primary />
          </div>
          <div className="xs-hero__phone" data-tilt>
            <Phone src={`${DIR}/screen-chat.webp`} alt={x.heroAlt} eager />
          </div>
        </Container>
      </section>

      <Section id="on-device" title={x.local.title} lede={x.local.body} tone="panel">
        <Facts items={x.local.items} icons={LOCAL_ICONS} />
      </Section>

      <Section id="screens" title={x.screens.title} lede={x.screens.note}>
        <ul className="xs-screens">
          {x.screens.items.map((s) => (
            <li key={s.key}>
              <figure>
                <Phone src={`${DIR}/screen-${s.key}.webp`} alt={s.alt} />
                <figcaption>{s.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="tools" title={x.tools.title} lede={x.tools.body} tone="panel">
        <Facts items={x.tools.items} three />
        <p className="xs-links">
          <More href={hrefFor("xedge-model", lang)}>{x.tools.model}</More>
        </p>
      </Section>

      <Section id="connections" title={x.optional.title} lede={x.optional.body}>
        <Facts items={x.optional.items} />
      </Section>

      <Section id="privacy" title={x.privacy.title} lede={x.privacy.body} tone="panel">
        <Checks items={x.privacy.points} />
        <p className="xs-links">
          <More href={`${hrefFor("privacy", lang)}#xedge`}>{x.privacy.policy}</More>
          <More href={hrefFor("support", lang)}>{x.privacy.support}</More>
        </p>
      </Section>

      <Section id="plans" title={x.plans.title} lede={x.plans.body}>
        <div className="xs-plans">
          {x.plans.plans.map((p) => (
            <article key={p.name} className="xs-plan">
              <h3>{p.name}</h3>
              <p className="xs-plan__kind">{p.kind}</p>
              <Checks items={p.lines} />
            </article>
          ))}
        </div>
        <p className="xs-note">{x.plans.note}</p>
      </Section>

      <Section id="android" title={x.android.title} lede={x.android.body}>
        <ol className="xs-steps">
          {x.android.steps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>
                <Inline text={step.body} />
              </p>
            </li>
          ))}
        </ol>
        <p className="xs-note">{x.android.note}</p>
      </Section>

      <Section id="requirements" title={x.requirements.title} tone="panel">
        <DescriptionList className="xs-reqs" items={x.requirements.items} />
      </Section>

      <Section id="get" title={x.contact.title}>
        <Stores c={c} />
        <p className="xs-note">
          <Inline text={x.contact.body} />
        </p>
      </Section>
    </>
  );
}
