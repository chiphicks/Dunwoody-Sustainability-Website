import type { Metadata } from "next";
import Link from "next/link";
import { BandArt } from "@/components/band-art";
import { LinkCards } from "@/components/link-cards";
import { LastChecked, PageHeader } from "@/components/ui";
import { allGuides, linksFor } from "@/lib/content";

export const metadata: Metadata = { title: "Learn" };

export default function Learn() {
  const links = linksFor("learn");
  return (
    <>
      <PageHeader title="Learn" art={<BandArt scene="learn" />}>Practical environmental sustainability guidance for homes, landscapes and businesses in Dunwoody</PageHeader>
      <div className="wrap section">
        <ul className="guide-links">
          {allGuides.map((guide) => (
            <li key={guide.id}>
              <h2>
                <Link href={`/learn/${guide.id}`}>{guide.title}</Link>
              </h2>
              <p>{guide.summary}</p>
              {guide.status === "placeholder" && <p className="placeholder-tag">Placeholder, guide not written yet</p>}
            </li>
          ))}
        </ul>
        <section className="follow">
          <h2>Who else to follow</h2>
          <LinkCards links={links} />
        </section>
        <LastChecked items={links} />
      </div>
    </>
  );
}
