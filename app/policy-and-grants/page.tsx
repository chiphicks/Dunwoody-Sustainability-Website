import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { BandArt } from "@/components/band-art";
import { LinkCards } from "@/components/link-cards";
import { Item, LastChecked, LinkedText, PageHeader } from "@/components/ui";
import { allPrograms, linksFor } from "@/lib/content";
import { todayInDunwoody } from "@/lib/content-rules.mjs";
import { formatDate } from "@/lib/dates";
import { OFFICES_SECTION, POLICY_SECTIONS } from "@/lib/sections";

export const metadata: Metadata = { title: "Policy & Grants" };

export default async function PolicyAndGrants() {
  await connection(); // Build this page for each visit, so passed deadlines are marked on time.
  const offices = linksFor("policy-and-grants");
  const today = todayInDunwoody(new Date());

  return (
    <>
      <PageHeader
        title={
          <>
            <span className="title-lead">Policy &amp; Grants</span> <span>Supporting Sustainability</span>
          </>
        }
        art={<BandArt scene="policy" />}
      >
        Laws, regulations, ordinances, guidelines and grant opportunities affecting the environment. Always confirm the details on the official page
      </PageHeader>
      <div className="wrap section">
        {POLICY_SECTIONS.map(({ id: level, title }) => {
          const programs = allPrograms.filter((program) => program.level === level);
          return (
            <section key={level} id={level}>
              <h2>{title}</h2>
              {level === "national" && (
                <p>
                  Many clean energy grants and other sustainability-related federal incentives were cancelled in 2025
                  and 2026. Hopefully, this trend will change in 2027.
                </p>
              )}
              {programs.length === 0 && <p className="empty">Nothing confirmed here yet.</p>}
              <ul className="cards">
                {programs.map((program) => {
                  const closed = program.deadline !== undefined && program.deadline < today;
                  return (
                    <Item
                      key={program.id}
                      id={program.id}
                      title={program.title}
                      href={program.sourceUrl}
                      placeholder={program.status === "placeholder"}
                    >
                      <p>
                        <LinkedText text={program.summary} links={program.links} />
                      </p>
                      {program.deadline && (
                        <p>
                          Deadline: <time dateTime={program.deadline}>{formatDate(program.deadline)}</time>
                          {closed && " (passed)"}
                        </p>
                      )}
                    </Item>
                  );
                })}
              </ul>
            </section>
          );
        })}
        <section id={OFFICES_SECTION.id}>
          <h2>{OFFICES_SECTION.title}</h2>
          <p className="one-line">
            Dunwoody&apos;s very own Sustainability Committee can be found{" "}
            <Link href="/get-involved#sustainability-committee">here</Link>. Other nearby city and county sustainability
            efforts are below:
          </p>
          <LinkCards links={offices} />
        </section>
        <LastChecked items={[...allPrograms, ...offices]} />
      </div>
    </>
  );
}
