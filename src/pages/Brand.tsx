import { Container } from "@xdev-asia/ui";
import type { BrandContent, Content } from "../content/types";
import { Inline } from "../Rich";
import { Section } from "../ui";

/** The logo v12 files, copied from xdev-ui `assets/brand`. */
const DIR = "/assets/brand";

const VERSIONS: { key: keyof BrandContent["versions"]; file: string; ground: "dark" | "light"; size: number }[] = [
  { key: "icon", file: "xdev-icon.svg", ground: "dark", size: 96 },
  { key: "blue", file: "xdev-icon-blue.svg", ground: "dark", size: 96 },
  { key: "lit", file: "xdev-mark-lit.svg", ground: "dark", size: 104 },
  { key: "flat", file: "xdev-mark.svg", ground: "light", size: 104 },
  { key: "tile", file: "xdev-mark-tile.svg", ground: "dark", size: 32 },
];

/** Product names are the same in every language. Only systems that are public are listed here. */
const SYSTEMS: { key: keyof BrandContent["systems"]; name: string; file: string }[] = [
  { key: "xdev", name: "xDev", file: "xdev-icon.svg" },
  { key: "ui", name: "xDev UI", file: "systems/xdev-ui-icon.svg" },
];

/** Fixed brand colours: they do not follow the page, so they are literals here. */
const COLOURS: { key: keyof BrandContent["colours"]; paint: string; values: string }[] = [
  { key: "blue", paint: "#2f62e6", values: "#2f62e6 · #2453d6" },
  { key: "orange", paint: "#ff7a3d", values: "#ff7a3d" },
  { key: "you", paint: "linear-gradient(180deg, #b9cfff, #4f84ff 50%, #2f62e6 50%, #1a3db3)", values: "#b9cfff → #4f84ff · #2f62e6 → #1a3db3" },
  { key: "agent", paint: "linear-gradient(180deg, #ffc9a3, #ff8a4f 50%, #ff7a3d 50%, #d94e14)", values: "#ffc9a3 → #ff8a4f · #ff7a3d → #d94e14" },
  { key: "ground", paint: "linear-gradient(180deg, #171d33, #06080e)", values: "#171d33 → #06080e" },
  { key: "core", paint: "linear-gradient(180deg, #ffffff, #ffe2cc)", values: "#ffffff → #ffe2cc" },
];

/**
 * The brand page: the logo files, the system marks, colours, type and rules. The marks stand on fixed dark or
 * light stages (the files are made for one ground each), so they read the same in both themes.
 */
export function Brand({ c }: { c: Content }) {
  const b = c.brand;
  return (
    <>
      <section className="xs-section xs-page-top" aria-labelledby="brand-h">
        <Container className="xs-brand-intro">
          <header className="xs-head">
            <h1 id="brand-h">{b.title}</h1>
            <p className="xs-lede">{b.lede}</p>
          </header>
          <div className="xs-stage" data-tone="dark">
            <img src={`${DIR}/xdev-icon.svg`} alt="" width={168} height={168} />
          </div>
        </Container>
      </section>

      <Section id="logo" title={b.logoTitle} tone="panel">
        <ul className="xs-cards">
          {VERSIONS.map((v) => (
            <li key={v.key} className="xs-card">
              <div className="xs-stage" data-tone={v.ground}>
                <img src={`${DIR}/${v.file}`} alt="" width={v.size} height={v.size} loading="lazy" />
              </div>
              <h3>{b.versions[v.key].name}</h3>
              <p>{b.versions[v.key].body}</p>
              <p>
                <a className="xs-link" href={`${DIR}/${v.file}`} download>
                  {b.download} · <span className="xs-mono">{v.file}</span>
                </a>
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="systems" title={b.systemsTitle} lede={b.systemsIntro}>
        <div className="xs-tools">
          {SYSTEMS.map((s) => (
            <article key={s.key} className="xs-tool">
              <img src={`${DIR}/${s.file}`} alt="" width={64} height={64} loading="lazy" />
              <div>
                <h3 translate="no">{s.name}</h3>
                <p>{b.systems[s.key].body}</p>
                <p className="xs-muted">{b.systems[s.key].shape}</p>
                <p>
                  <a className="xs-link" href={`${DIR}/${s.file}`} download>
                    {b.download}
                  </a>
                </p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="colour" title={b.colourTitle} tone="panel">
        <ul className="xs-swatches">
          {COLOURS.map((col) => (
            <li key={col.key}>
              <div className="xs-swatch" style={{ background: col.paint }} />
              <h3>{b.colours[col.key].name}</h3>
              <code className="xs-mono">{col.values}</code>
              <p>{b.colours[col.key].use}</p>
            </li>
          ))}
        </ul>
      </Section>

      <section className="xs-section" aria-label={`${b.typeTitle}, ${b.rulesTitle}, ${b.filesTitle}`}>
        <Container className="xs-notes3">
          <div>
            <h2 id="type">{b.typeTitle}</h2>
            {b.type.map((p, i) => (
              <p key={i}>
                <Inline text={p} />
              </p>
            ))}
          </div>
          <div>
            <h2 id="rules">{b.rulesTitle}</h2>
            <ul>
              {b.rules.map((r, i) => (
                <li key={i}>
                  <Inline text={r} />
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 id="files">{b.filesTitle}</h2>
            {b.files.map((p, i) => (
              <p key={i}>
                <Inline text={p} />
              </p>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
