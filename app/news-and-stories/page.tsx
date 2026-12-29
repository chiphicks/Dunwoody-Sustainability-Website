import type { Metadata } from "next";
import { BandArt } from "@/components/band-art";
import { ContentLink, LastChecked, PageHeader, PlaceholderTag } from "@/components/ui";
import { allArticles } from "@/lib/content";
import { formatDate } from "@/lib/dates";

export const metadata: Metadata = { title: "News & Stories" };

const REGIONS = [
  ["dunwoody", "Dunwoody"],
  ["georgia", "Metro Atlanta and Georgia"],
  ["national", "Around the country"],
] as const;

export default function NewsAndStories() {
  return (
    <>
      <PageHeader title="News & Stories" art={<BandArt scene="news" />}>
        Recent articles about sustainability in Dunwoody, metro Atlanta and beyond
      </PageHeader>
      <div className="wrap section">
        <p className="page-note">Each headline opens the article on the publication&apos;s own website. Some may ask you to subscribe.</p>
        {REGIONS.map(([region, heading]) => {
          const articles = allArticles.filter((article) => article.region === region);
          if (articles.length === 0) return null;
          return (
            <section key={region}>
              <h2>{heading}</h2>
              <ul className="cards">
                {articles.map(({ id, status, title, summary, publication, published, url }) => (
                  <li key={id} id={id} className={status === "placeholder" ? "item is-placeholder" : "item"}>
                    {status === "placeholder" && <PlaceholderTag />}
                    <h3>{url ? <ContentLink href={url}>{title}</ContentLink> : title}</h3>
                    {publication && published && (
                      <p className="label">
                        {publication}, <time dateTime={published}>{formatDate(published)}</time>
                      </p>
                    )}
                    <p>{summary}</p>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
        <LastChecked items={allArticles} />
      </div>
    </>
  );
}
