import type { ReactNode } from "react";
import { formatDate } from "@/lib/dates";

export function PageHeader({ title, children }: { title: string; children: ReactNode }) {
  return (
    <header className="page-header">
      <div className="wrap">
        <h1>{title}</h1>
        <p>{children}</p>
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
  children,
}: {
  id: string;
  title: string;
  placeholder: boolean;
  label?: string;
  children: ReactNode;
}) {
  return (
    <li id={id} className={placeholder ? "item is-placeholder" : "item"}>
      {placeholder && <PlaceholderTag />}
      <h3>{title}</h3>
      {label && <p className="label">{label}</p>}
      {children}
    </li>
  );
}
