import Image from "next/image";
import { Fragment, type ComponentProps, type ReactNode } from "react";
import type { TextLink } from "@/lib/content";
import { formatDate } from "@/lib/dates";

/** The pale green band at the top of a page, with a drawing beside the title. Its line of text has no final period. */
export function PageHeader({ title, art, children }: { title: ReactNode; art: ReactNode; children: ReactNode }) {
  return (
    <header className="page-header">
      <div className="wrap">
        <div>
          <h1>{title}</h1>
          <p>{children}</p>
        </div>
        {art}
      </div>
    </header>
  );
}

export function PlaceholderTag() {
  return <p className="placeholder-tag">Placeholder, not a real listing</p>;
}

/**
 * A link from the content files. One that leaves this site opens in a new tab,
 * and tells people using a screen reader so.
 */
export function ContentLink({ href, title, children, "aria-label": label }: ComponentProps<"a">) {
  if (!href?.startsWith("http")) {
    return (
      <a href={href} title={title} aria-label={label}>
        {children}
      </a>
    );
  }
  return (
    <a href={href} title={title} aria-label={label && `${label} (opens in a new tab)`} target="_blank" rel="noopener">
      {children}
      {!label && <span className="visually-hidden"> (opens in a new tab)</span>}
    </a>
  );
}

/** Text with the first mention of each listed name turned into a link. */
export function LinkedText({ text, links = [] }: { text: string; links?: TextLink[] }) {
  const found = links
    .map((link) => ({ ...link, start: text.indexOf(link.text) }))
    .sort((a, b) => a.start - b.start);
  const last = found.at(-1);
  return (
    <>
      {found.map((link, i) => {
        const previous = found[i - 1];
        return (
          <Fragment key={link.url}>
            {text.slice(previous ? previous.start + previous.text.length : 0, link.start)}
            <ContentLink href={link.url}>{link.text}</ContentLink>
          </Fragment>
        );
      })}
      {text.slice(last ? last.start + last.text.length : 0)}
    </>
  );
}

/** Links to the page that confirms a listing. */
export function Source({ url }: { url?: string }) {
  if (!url) return null;
  return (
    <p className="source">
      <ContentLink href={url}>Source: {new URL(url).hostname.replace(/^www\./, "")}</ContentLink>
    </p>
  );
}

/** One line for the bottom of a page. It gives the oldest date, so it is true for every item shown. */
export function LastChecked({ items }: { items: { lastChecked?: string }[] }) {
  const dates = items.flatMap(({ lastChecked }) => lastChecked ?? []).sort();
  if (dates.length === 0) return null;
  return (
    <p className="last-checked">
      Last checked <time dateTime={dates[0]}>{formatDate(dates[0])}</time>
      {dates[0] !== dates.at(-1) && " or later"}
    </p>
  );
}

export function Item({
  id,
  title,
  href,
  placeholder,
  label,
  badge,
  logo,
  wrapLogo,
  bCorpUrl,
  children,
}: {
  id: string;
  title: string;
  /** Turns the title into a link. */
  href?: string;
  placeholder: boolean;
  label?: string;
  badge?: ReactNode;
  /** A file in public/logos. The title already names the group, so it has no alt text. */
  logo?: string;
  /** Lets the text wrap around the logo, for longer descriptions. */
  wrapLogo?: boolean;
  /** The business's page in the B Corp directory. Shows the Certified B Corp mark, linked to that page, under the logo. */
  bCorpUrl?: string;
  children: ReactNode;
}) {
  const art = logo && <Image className="item-logo" src={`/logos/${logo}`} alt="" width={132} height={72} />;
  const heading = (
    <div>
      <h3>{href ? <ContentLink href={href}>{title}</ContentLink> : title}</h3>
      {label && <p className="label">{label}</p>}
    </div>
  );
  return (
    <li id={id} className={placeholder ? "item is-placeholder" : "item"}>
      {placeholder && <PlaceholderTag />}
      {art && wrapLogo ? (
        <div className="wrap-logo">
          {/* First, so the title and text wrap around it */}
          {bCorpUrl ? (
            <div className="logo-stack">
              {art}
              <ContentLink href={bCorpUrl} aria-label="Certified B Corporation listing">
                <Image className="b-corp" src="/logos/certified-b-corp.png" alt="Certified B Corporation" width={60} height={101} />
              </ContentLink>
            </div>
          ) : (
            art
          )}
          {heading}
          {children}
        </div>
      ) : (
        <>
          <div className="item-head">
            {badge}
            {heading}
            {art}
          </div>
          {children}
        </>
      )}
    </li>
  );
}
