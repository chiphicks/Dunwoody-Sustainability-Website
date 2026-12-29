import Image from "next/image";
import type { ComponentProps, ReactNode } from "react";
import { formatDate } from "@/lib/dates";

/** The pale green band at the top of a page, with a drawing beside the title. Its line of text has no final period. */
export function PageHeader({ title, art, children }: { title: string; art: ReactNode; children: ReactNode }) {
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
  placeholder,
  label,
  badge,
  logo,
  children,
}: {
  id: string;
  title: string;
  placeholder: boolean;
  label?: string;
  badge?: ReactNode;
  /** A file in public/logos. The title already names the group, so it has no alt text. */
  logo?: string;
  children: ReactNode;
}) {
  return (
    <li id={id} className={placeholder ? "item is-placeholder" : "item"}>
      {placeholder && <PlaceholderTag />}
      <div className="item-head">
        {badge}
        <div>
          <h3>{title}</h3>
          {label && <p className="label">{label}</p>}
        </div>
        {logo && <Image className="item-logo" src={`/logos/${logo}`} alt="" width={132} height={72} />}
      </div>
      {children}
    </li>
  );
}
