import type { Metadata } from "next";
import { BandArt } from "@/components/band-art";
import { Item, PageHeader, Source } from "@/components/ui";
import { allGroups } from "@/lib/content";

export const metadata: Metadata = { title: "Get Involved" };

export default function GetInvolved() {
  return (
    <>
      <PageHeader title="Get Involved" art={<BandArt scene="involved" />}>Join a local group or speak up at a public meeting.</PageHeader>
      <div className="wrap section">
        <section>
          <h2>Groups and meetings</h2>
          <p>Links go to each organizer&apos;s own page.</p>
          <ul className="cards">
            {allGroups.map((group) => (
              <Item
                key={group.id}
                id={group.id}
                title={group.title}
                placeholder={group.status === "placeholder"}
                label={group.city}
              >
                <p>{group.summary}</p>
                {group.signUpUrl && (
                  <p>
                    <a href={group.signUpUrl}>Visit {group.title}</a>
                  </p>
                )}
                <Source url={group.sourceUrl} checked={group.lastChecked} />
              </Item>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
