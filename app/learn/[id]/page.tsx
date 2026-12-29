import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { BandArt } from "@/components/band-art";
import { LearnNav } from "@/components/learn-nav";
import { LinkCards } from "@/components/link-cards";
import { ContentLink, LastChecked, PageHeader } from "@/components/ui";
import { allGuides, guideText, linksFor } from "@/lib/content";

/** Turns a heading into an address, so the sidebar can link to it. */
const slug = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const dynamicParams = false;

export function generateStaticParams() {
  return allGuides.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: PageProps<"/learn/[id]">): Promise<Metadata> {
  const { id } = await params;
  const guide = allGuides.find((item) => item.id === id);
  return { title: guide?.title, description: guide?.summary };
}

export default async function GuidePage({ params }: PageProps<"/learn/[id]">) {
  const { id } = await params;
  const guide = allGuides.find((item) => item.id === id);
  if (!guide) notFound();
  const text = await guideText(id);
  const links = linksFor(id);
  const headings = [...text.matchAll(/^## (.+)$/gm)].map((match) => match[1].trim());
  if (links.length > 0) headings.push("Who else to follow");

  return (
    <>
      <PageHeader title={guide.title} art={<BandArt scene="learn" guide={guide.id} />}>
        {guide.summary.replace(/\.$/, "")}
      </PageHeader>
      <div className="wrap section with-learn-nav">
        <LearnNav
          guides={allGuides.map(({ id, title }) => ({ id, title }))}
          current={id}
          sections={headings.map((title) => ({ id: slug(title), title }))}
        />
        <article className="prose">
          {guide.status === "placeholder" && (
            <p className="placeholder-tag">Placeholder, guide not written yet</p>
          )}
          <Markdown
            remarkPlugins={[remarkGfm]}
            components={{ a: ContentLink, h2: ({ children }) => <h2 id={slug(String(children))}>{children}</h2> }}
          >
            {text}
          </Markdown>
          {links.length > 0 && (
            <section>
              <h2 id={slug("Who else to follow")}>Who else to follow</h2>
              <LinkCards links={links} />
            </section>
          )}
          {guide.sources && (
            <section>
              <h2>Sources</h2>
              <ul>
                {guide.sources.map((source) => (
                  <li key={source.url}>
                    <ContentLink href={source.url}>{source.title}</ContentLink>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <p>
            <Link href="/learn">Back to Learn</Link>
          </p>
          <LastChecked items={[guide, ...links]} />
        </article>
      </div>
    </>
  );
}
