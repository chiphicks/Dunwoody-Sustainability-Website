import { Fragment, type ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { BandArt } from "@/components/band-art";
import { CartTip } from "@/components/cart-tip";
import { LinkCards } from "@/components/link-cards";
import { GardenSpotlight } from "@/components/garden-spotlight";
import { InvasivePlants } from "@/components/invasive-plants";
import { TreeBenefits } from "@/components/tree-benefits";
import { ContentLink, LastChecked, PageHeader } from "@/components/ui";
import { allGuides, guideText, linksFor, PICTURE } from "@/lib/content";

/** Turns a heading into an address, so a link can go straight to it. */
const slug = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Pictures a guide can show, by the name in double brackets. */
const PICTURES: Record<string, ReactNode> = {
  "tree-benefits": <TreeBenefits />,
  "invasive-plants": <InvasivePlants />,
};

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
  // The opening is everything above the first heading. It's larger and as wide as the page.
  const [opening] = text.split(/^## /m, 1);
  const links = linksFor(id);

  return (
    <>
      <PageHeader title={guide.title} art={<BandArt scene="learn" guide={guide.id} />}>
        {guide.summary.replace(/\.$/, "")}
      </PageHeader>
      <div className="wrap section">
        <article className="prose">
          {guide.status === "placeholder" && (
            <p className="placeholder-tag">Placeholder, guide not written yet</p>
          )}
          <div className="opening">
            <Markdown components={{ a: ContentLink }}>{opening}</Markdown>
          </div>
          {text
            .slice(opening.length)
            .split(PICTURE)
            .map((part, i) =>
              // Every second part is the name of a picture.
              i % 2 ? (
                <Fragment key={i}>{PICTURES[part]}</Fragment>
              ) : (
                <Markdown
                  key={i}
                  remarkPlugins={[remarkGfm]}
                  components={{
                    a: ContentLink,
                    h2: ({ children }) => <h2 id={slug(String(children))}>{children}</h2>,
                    // Text marked with > in the recycling guide goes in the box with the blue cart.
                    ...(id === "recycling" && { blockquote: ({ children }) => <CartTip>{children}</CartTip> }),
                  }}
                >
                  {part}
                </Markdown>
              ),
            )}
          {links.length > 0 && (
            <section>
              <h2 id={slug("Who else to follow")}>Who else to follow</h2>
              <LinkCards links={links} />
            </section>
          )}
          <div className="article-end">
            {guide.sources && (
              <section className="sources">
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
            {id === "native-plants" && <GardenSpotlight />}
          </div>
          <p>
            <Link href="/learn">Back to Learn</Link>
          </p>
          <LastChecked items={[guide, ...links]} />
        </article>
      </div>
    </>
  );
}
