import type { Metadata } from "next";
import { PageHeader, PlaceholderTag } from "@/components/ui";
import { allLinks } from "@/lib/content";
import { formatDate } from "@/lib/dates";

export const metadata: Metadata = { title: "Helpful Links" };

export default function HelpfulLinks() {
  return (
    <>
      <PageHeader title="Helpful Links">Local and Georgia groups to follow, learn from and join.</PageHeader>
      <div className="wrap section">
        <ul className="rows">
          {allLinks.map(({ id, status, title, summary, url, facebook, instagram, lastChecked }) => (
            <li key={id} id={id} className={status === "placeholder" ? "item is-placeholder" : "item"}>
              {status === "placeholder" && <PlaceholderTag />}
              <h2 className="result-title">{url ? <a href={url}>{title}</a> : title}</h2>
              <p>{summary}</p>
              {(facebook || instagram) && (
                <p className="social">
                  {facebook && <a href={facebook} aria-label={`Facebook: ${title}`}>Facebook</a>}
                  {instagram && <a href={instagram} aria-label={`Instagram: ${title}`}>Instagram</a>}
                </p>
              )}
              {lastChecked && (
                <p className="source">
                  <span>
                    Last checked <time dateTime={lastChecked}>{formatDate(lastChecked)}</time>
                  </span>
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
