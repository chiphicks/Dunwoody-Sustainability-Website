import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { BandArt } from "@/components/band-art";
import { LinkCard, LinkCards } from "@/components/link-cards";
import { Item, LastChecked, PageHeader, Source } from "@/components/ui";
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
      <PageHeader title="Policy & Grants" art={<BandArt scene="policy" />}>
        Laws, regulations, ordinances, guidelines and grant opportunities affecting the environment. Always confirm the details on the official page
      </PageHeader>
      <div className="wrap section">
        {POLICY_SECTIONS.map(({ id: level, title, area }) => {
          const programs = allPrograms.filter((program) => program.level === level);
          return (
            <section key={level} id={level}>
              <h2>{title}</h2>
              <p>{area}</p>
              {programs.length === 0 && <p className="empty">Nothing confirmed here yet.</p>}
              <ul className="cards">
                {programs.map((program) => {
                  const closed = program.deadline !== undefined && program.deadline < today;
                  return (
                    <Item
                      key={program.id}
                      id={program.id}
                      title={program.title}
                      placeholder={program.status === "placeholder"}
                      label={program.kind && `${program.kind}: ${closed ? "deadline passed" : program.state}`}
                    >
                      <p>{program.summary}</p>
                      {program.appliesTo && <p>Who it applies to: {program.appliesTo}</p>}
                      {program.deadline && (
                        <p>
                          Deadline: <time dateTime={program.deadline}>{formatDate(program.deadline)}</time>
                        </p>
                      )}
                      <Source url={program.sourceUrl} />
                    </Item>
                  );
                })}
                {offices.filter((office) => office.level === level).map((office) => (
                  <LinkCard key={office.id} link={office} />
                ))}
              </ul>
            </section>
          );
        })}
        <section id={OFFICES_SECTION.id}>
          <h2>{OFFICES_SECTION.title}</h2>
          <p>
            City and county pages to follow. Dunwoody&apos;s own Sustainability Committee is on{" "}
            <Link href="/get-involved#sustainability-committee">Get Involved</Link>.
          </p>
          <LinkCards links={offices.filter((office) => !office.level)} />
        </section>
        <LastChecked items={[...allPrograms, ...offices]} />
      </div>
    </>
  );
}
