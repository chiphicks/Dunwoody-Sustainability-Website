import type { Metadata } from "next";
import Link from "next/link";
import { BandArt } from "@/components/band-art";
import { SocialLinks } from "@/components/social-links";
import { ContentLink, Item, LastChecked, PageHeader, Source } from "@/components/ui";
import { allGroups } from "@/lib/content";

export const metadata: Metadata = { title: "Get Involved" };

export default function GetInvolved() {
  return (
    <>
      <PageHeader title="Get Involved in Sustainability" art={<BandArt scene="involved" />}>
        Join, learn, and take action to improve the quality of life in your community
      </PageHeader>
      <div className="wrap section">
        <section>
          <h2>Volunteer &amp; Advocacy Opportunities</h2>
          <p>Links go to each organizer&apos;s own page.</p>
          <p>
            Want something on the calendar? <Link href="/events">See Events</Link>
          </p>
          <ul className="cards">
            {allGroups.map((group) => (
              <Item
                key={group.id}
                id={group.id}
                title={group.title}
                placeholder={group.status === "placeholder"}
                label={group.city}
                logo={group.logo}
              >
                <p>{group.summary}</p>
                {group.signUpUrl && (
                  <p>
                    <ContentLink href={group.signUpUrl}>{group.linkText ?? `Visit ${group.title}`}</ContentLink>
                  </p>
                )}
                {(group.facebook || group.instagram) && (
                  <SocialLinks owner={group.title} links={{ Facebook: group.facebook, Instagram: group.instagram }} />
                )}
                <Source url={group.sourceUrl} />
              </Item>
            ))}
          </ul>
        </section>
        <LastChecked items={allGroups} />
      </div>
    </>
  );
}
