import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { BandArt } from "@/components/band-art";
import { PageHeader } from "@/components/ui";
import { allGuides, guideText } from "@/lib/content";
import { formatDate } from "@/lib/dates";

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

  return (
    <>
      <PageHeader title={guide.title} art={<BandArt scene="learn" />}>{guide.summary}</PageHeader>
      <article className="wrap section prose">
        {guide.status === "placeholder" && (
          <p className="placeholder-tag">Placeholder, guide not written yet</p>
        )}
        <Markdown remarkPlugins={[remarkGfm]}>{await guideText(id)}</Markdown>
        {guide.sources && guide.lastChecked && (
          <section>
            <h2>Sources</h2>
            <ul>
              {guide.sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url}>{source.title}</a>
                </li>
              ))}
            </ul>
            <p>
              Last checked <time dateTime={guide.lastChecked}>{formatDate(guide.lastChecked)}</time>
            </p>
          </section>
        )}
        <p>
          <Link href="/learn">Back to Learn</Link>
        </p>
      </article>
    </>
  );
}
