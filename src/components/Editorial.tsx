import type { ReactNode } from "react";
import type { Figure } from "../content/facts";
import type { SiteImage } from "../content/images.gen";

/** A section heading with a numbered rubric above it, annual-report style. */
export function SectionHead({
  num,
  kicker,
  title,
  id,
  children,
  as: Tag = "h2",
}: {
  num?: string;
  kicker: string;
  title: ReactNode;
  id?: string;
  children?: ReactNode;
  as?: "h2" | "h3";
}) {
  return (
    <div className="section-head">
      <p className="rubric">
        {num && <span className="rubric__num">{num}</span>}
        <span>{kicker}</span>
      </p>
      <Tag id={id} className="section-head__title">
        {title}
      </Tag>
      {children && <div className="section-head__dek">{children}</div>}
    </div>
  );
}

export function Stat({ figure, tone }: { figure: Figure; tone?: "night" }) {
  return (
    <div className={`stat${tone ? ` stat--${tone}` : ""}`}>
      <p className="stat__value">
        <StatValue value={figure.value} />
      </p>
      <p className="stat__label">{figure.label}</p>
      <p className="stat__source">
        <span className="visually-hidden">Source: </span>
        {figure.source}
      </p>
    </div>
  );
}

/** Splits "~3,600" or "35 years" so the approximation mark and unit can be set smaller than the numeral. */
export function StatValue({ value }: { value: string }) {
  const m = /^(~?)([\d,.]+\+?)\s*(.*)$/.exec(value);
  if (!m) return <>{value}</>;
  const [, approx, num, unit] = m;
  return (
    <>
      {approx && (
        <>
          <span className="stat__approx" aria-hidden="true">
            ~
          </span>
          <span className="visually-hidden">about </span>
        </>
      )}
      {num}
      {unit && <span className="stat__unit"> {unit}</span>}
    </>
  );
}

export function Picture({
  image,
  alt,
  sizes,
  className,
  priority = false,
  position,
}: {
  image: SiteImage;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  position?: string;
}) {
  return (
    <img
      className={className}
      src={image.src}
      srcSet={image.srcSet}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : undefined}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}

export function PullQuote({ children, cite, className }: { children: ReactNode; cite?: ReactNode; className?: string }) {
  return (
    <figure className={`pullquote${className ? ` ${className}` : ""}`}>
      <blockquote>
        <p>{children}</p>
      </blockquote>
      {cite && <figcaption>{cite}</figcaption>}
    </figure>
  );
}

/** A small mono "evidence" line under a claim. */
export function Evidence({ children }: { children: ReactNode }) {
  return <p className="evidence">{children}</p>;
}

/** A tick mark, the site’s recurring "verified" glyph. */
export function Tick() {
  return (
    <svg className="tick" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="M2.5 8.8 6.3 12.4 13.5 3.6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
    </svg>
  );
}

export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 20 12" aria-hidden="true" focusable="false">
      <path d="M0 6h18M13 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
