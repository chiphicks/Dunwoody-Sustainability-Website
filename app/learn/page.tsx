import type { Metadata } from "next";
import Link from "next/link";
import { BandArt } from "@/components/band-art";
import { GUIDE_ART } from "@/components/guide-art";
import { LinkCards } from "@/components/link-cards";
import { LastChecked, PageHeader } from "@/components/ui";
import { allGuides, linksFor } from "@/lib/content";

export const metadata: Metadata = { title: "Learn" };

export default function Learn() {
  const links = linksFor("learn");
  return (
    <>
      <PageHeader title="Learn About Sustainability" art={<BandArt scene="learn" />}>Practical environmental sustainability guidance for homes, landscapes and businesses in Dunwoody</PageHeader>
      <div className="wrap section">
        <ul className="guide-links">
          {allGuides.map((guide) => (
            <li key={guide.id}>
              <div className="guide-pic">
                {/* The drawing from the article's own green band. It is decoration, so screen readers skip it. */}
                <svg className="meadow" viewBox="0 0 336 220" aria-hidden="true">
                  {GUIDE_ART[guide.id]}
                </svg>
              </div>
              <div className="guide-text">
                <h2>
                  <Link href={`/learn/${guide.id}`}>{guide.title}</Link>
                </h2>
                <p>{guide.summary}</p>
                {guide.status === "placeholder" && <p className="placeholder-tag">Placeholder, guide not written yet</p>}
              </div>
            </li>
          ))}
        </ul>
        <section className="follow">
          <h2 className="heading-bar">Who Else to Follow:</h2>
          <LinkCards links={links} />
        </section>
        <LastChecked items={links} />
      </div>
    </>
  );
}
