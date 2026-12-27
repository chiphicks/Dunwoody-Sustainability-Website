import type { Metadata } from "next";
import { PageHeader, PlaceholderTag } from "@/components/ui";
import { allLinks } from "@/lib/content";
import { formatDate } from "@/lib/dates";

export const metadata: Metadata = { title: "Helpful Links" };

const CATEGORIES = [
  ["groups", "Groups and resources"],
  ["government", "Government"],
] as const;

export default function HelpfulLinks() {
  return (
    <>
      <PageHeader title="Helpful Links">Groups, resources and government offices to follow and learn from.</PageHeader>
      <div className="wrap section">
        {CATEGORIES.map(([category, heading]) => (
          <section key={category}>
            <h2>{heading}</h2>
            <ul className="rows">
              {allLinks.filter((link) => link.category === category).map(({ id, status, title, summary, url, facebook, instagram, lastChecked }) => (
                <li key={id} id={id} className={status === "placeholder" ? "item is-placeholder" : "item"}>
                  {status === "placeholder" && <PlaceholderTag />}
                  <h3>{url ? <a href={url}>{title}</a> : title}</h3>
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
          </section>
        ))}
      </div>
    </>
  );
}
