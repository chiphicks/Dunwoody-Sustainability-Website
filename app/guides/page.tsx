import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui";
import { allGuides } from "@/lib/content";

export const metadata: Metadata = { title: "Guides" };

export default function Guides() {
  return (
    <>
      <PageHeader title="Guides">Practical help for homes, yards and apartments in Dunwoody.</PageHeader>
      <div className="wrap section">
        <ul className="guide-links">
          {allGuides.map((guide) => (
            <li key={guide.id}>
              <h2>
                <Link href={`/guides/${guide.id}`}>{guide.title}</Link>
              </h2>
              <p>{guide.summary}</p>
              {guide.status === "placeholder" && <p className="placeholder-tag">Placeholder, guide not written yet</p>}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
