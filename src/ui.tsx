import { Container, Icon } from "@xdev-asia/ui";
import type { ReactNode } from "react";

/** A part of a page: one Container, a heading with an optional line under it, then the content. */
export function Section({
  id,
  title,
  more,
  lede,
  tone,
  children,
}: {
  id: string;
  title: ReactNode;
  /** A quieter second sentence in the heading. */
  more?: string;
  lede?: ReactNode;
  /** "panel": a band one step off the page ground, to break a long page into parts. */
  tone?: "panel";
  children: ReactNode;
}) {
  return (
    <section className="xs-section" id={id} aria-labelledby={`${id}-h`} data-tone={tone}>
      <Container>
        <header className="xs-head">
          <h2 id={`${id}-h`}>
            {title}
            {more ? <span className="xs-head__more"> {more}</span> : null}
          </h2>
          {lede ? <p className="xs-lede">{lede}</p> : null}
        </header>
        {children}
      </Container>
    </section>
  );
}

/** A text link that leads on, with the library's arrow after its words. */
export function More({ href, children, external }: { href: string; children: ReactNode; external?: boolean }) {
  return (
    <a className="xs-more" href={href} {...(external ? { rel: "noopener" } : {})}>
      {children}
      <Icon name={external ? "arrow-up-right" : "arrow-right"} size={16} />
    </a>
  );
}

/** A list of short lines, each with the library's check mark. */
export function Checks({ items }: { items: ReactNode[] }) {
  return (
    <ul className="xs-checks">
      {items.map((item, i) => (
        <li key={i}>
          <Icon name="check" size={16} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** A phone screenshot, 720 px wide, in a plain bezel (`height` when it is not 9:20). `eager` for the one above the fold. */
export function Phone({ src, alt, eager, className, height = 1600 }: { src: string; alt: string; eager?: boolean; className?: string; height?: number }) {
  return (
    <span className={`xs-phone${className ? ` ${className}` : ""}`}>
      <img src={src} alt={alt} width={720} height={height} loading={eager ? undefined : "lazy"} decoding="async" />
    </span>
  );
}
