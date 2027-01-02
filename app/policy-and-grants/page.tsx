import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { BandArt } from "@/components/band-art";
import { LinkCard } from "@/components/link-cards";
import { Item, LastChecked, LinkedText, PageHeader } from "@/components/ui";
import { allPrograms, linksFor, type Program } from "@/lib/content";
import { todayInDunwoody } from "@/lib/content-rules.mjs";
import { formatDate } from "@/lib/dates";
import { POLICY_SECTIONS } from "@/lib/sections";

export const metadata: Metadata = { title: "Policy & Grants" };

function ProgramCard({ program, today, headingLevel }: { program: Program; today: string; headingLevel?: "h4" }) {
  const closed = program.deadline !== undefined && program.deadline < today;
  return (
    <Item
      id={program.id}
      title={program.title}
      href={program.sourceUrl}
      placeholder={program.status === "placeholder"}
      headingLevel={headingLevel}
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
}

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
          if (level === "local") {
            return (
              <section key={level} id={level}>
                <h2>{title}</h2>
                <section className="topic">
                  <h3>Dunwoody and DeKalb</h3>
                  <p>
                    Dunwoody&apos;s very own Sustainability Committee can be found{" "}
                    <Link href="/get-involved#sustainability-committee">here</Link>.
                  </p>
                  <ul className="cards">
                    {programs.map((program) => (
                      <ProgramCard key={program.id} program={program} today={today} headingLevel="h4" />
                    ))}
                    {offices.filter((office) => office.dekalb).map((office) => (
                      <LinkCard key={office.id} link={office} headingLevel="h4" />
                    ))}
                  </ul>
                </section>
                <section className="topic">
                  <h3>Other nearby cities</h3>
                  <ul className="cards">
                    {offices.filter((office) => !office.dekalb).map((office) => (
                      <LinkCard key={office.id} link={office} headingLevel="h4" />
                    ))}
                  </ul>
                </section>
              </section>
            );
          }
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
                {programs.map((program) => (
                  <ProgramCard key={program.id} program={program} today={today} />
                ))}
              </ul>
            </section>
          );
        })}
        <LastChecked items={[...allPrograms, ...offices]} />
      </div>
    </>
  );
}
