import type { Metadata } from "next";
import { BandArt } from "@/components/band-art";
import { TopicArt } from "@/components/guide-art";
import { SocialLinks } from "@/components/social-links";
import { ContentLink, LastChecked, PageHeader, PlaceholderTag } from "@/components/ui";
import { allArticles, allGuides, linksFor, type Article } from "@/lib/content";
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

/** Stories for one header in the box beside the Dunwoody stories, newest first. */
function ColumnEntries({ column }: { column: Article["column"] }) {
  return allArticles
    .filter((article) => article.column === column)
    .map(({ id, title, summary, publication, published, url }) => (
      <li key={id} id={id}>
        <h4>{url ? <ContentLink href={url}>{title}</ContentLink> : title}</h4>
        {publication && published && (
          <p className="label">
            {publication}, <time dateTime={published}>{formatDate(published)}</time>
          </p>
        )}
        <p>{summary}</p>
      </li>
    ));
}

/** The tall box at the top right, for letters and local columns. */
function LocalVoices() {
  return (
    <aside className="local-voices" aria-label="Letters and local columns">
      <section>
        <h3>Letters to the Crier</h3>
        <ul>
          <ColumnEntries column="crier-letters" />
        </ul>
      </section>
      <section>
        <h3>AHA Connection</h3>
        <ul>
          {linksFor("news-and-stories").map(({ id, title, summary, url, facebook, instagram, x, youtube }) => (
            <li key={id} id={id}>
              <h4>{url ? <ContentLink href={url}>{title}</ContentLink> : title}</h4>
              <p>{summary}</p>
              <SocialLinks owner={title} links={{ Facebook: facebook, Instagram: instagram, X: x, YouTube: youtube }} />
            </li>
          ))}
          <ColumnEntries column="aha-connection" />
        </ul>
      </section>
    </aside>
  );
}

export default function NewsAndStories() {
  const local = allArticles.filter((article) => article.region === "dunwoody" && !article.column);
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
        <div className="local-news">
          <section>
            <h2>Dunwoody</h2>
            <Articles items={local} heading="h3" />
          </section>
          <LocalVoices />
        </div>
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
        <LastChecked items={[...allArticles, ...linksFor("news-and-stories")]} />
      </div>
    </>
  );
}
