import type { ReactNode } from "react";
import { formatDate } from "@/lib/dates";

/** The pale green band at the top of a page, with a drawing beside the title. */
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

/** Shows where a fact came from and when it was last checked. */
export function Source({ url, checked }: { url?: string; checked?: string }) {
  if (!url || !checked) return null;
  return (
    <p className="source">
      <a href={url}>Source: {new URL(url).hostname.replace(/^www\./, "")}</a>
      <span>
        Last checked <time dateTime={checked}>{formatDate(checked)}</time>
      </span>
    </p>
  );
}

export function Item({
  id,
  title,
  placeholder,
  label,
  badge,
  children,
}: {
  id: string;
  title: string;
  placeholder: boolean;
  label?: string;
  badge?: ReactNode;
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
      </div>
      {children}
    </li>
  );
}
