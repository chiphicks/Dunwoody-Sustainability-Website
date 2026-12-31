import type { Metadata } from "next";
import { BandArt } from "@/components/band-art";
import { TopicArt } from "@/components/guide-art";
import { ContentLink, LastChecked, PageHeader, PlaceholderTag } from "@/components/ui";
import { allArticles, allGuides, type Article } from "@/lib/content";
import { formatDate } from "@/lib/dates";

export const metadata: Metadata = { title: "News & Stories" };

function Articles({ items, heading: Heading }: { items: Article[]; heading: "h3" | "h4" }) {
  return (
    <ul className="cards">
      {items.map(({ id, status, title, summary, publication, published, url }) => (
        <li key={id} id={id} className={status === "placeholder" ? "item is-placeholder" : "item"}>
          {status === "placeholder" && <PlaceholderTag />}
          <Heading>{url ? <ContentLink href={url}>{title}</ContentLink> : title}</Heading>
          {publication && published && (
            <p className="label">
              {publication}, <time dateTime={published}>{formatDate(published)}</time>
            </p>
          )}
          <p>{summary}</p>
        </li>
      ))}
    </ul>
  );
}

export default function NewsAndStories() {
  const local = allArticles.filter((article) => article.region === "dunwoody");
  const beyond = allArticles.filter((article) => article.region !== "dunwoody");
  // One group for each Learn article, in the same order and with the same name.
  const topics = allGuides
    .map(({ id, title }) => ({ id, title, items: beyond.filter((article) => article.topic === id) }))
    .filter(({ items }) => items.length > 0);

  return (
    <>
      <PageHeader title="Sustainability News &amp; Stories" art={<BandArt scene="news" />}>
        Recent articles about sustainability in Dunwoody, metro Atlanta and beyond
      </PageHeader>
      <div className="wrap section">
        <section>
          <h2>Dunwoody</h2>
          <Articles items={local} heading="h3" />
        </section>
        <section>
          <h2>Metro Atlanta and beyond</h2>
          {topics.map(({ id, title, items }) => (
            <section key={id} id={`topic-${id}`} className="topic">
              <header className="topic-head">
                <h3>{title}</h3>
                <TopicArt id={id} />
              </header>
              <Articles items={items} heading="h4" />
            </section>
          ))}
        </section>
        <LastChecked items={allArticles} />
      </div>
    </>
  );
}
