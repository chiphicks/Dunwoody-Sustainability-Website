import type { Metadata } from "next";
import Link from "next/link";
import { BandArt } from "@/components/band-art";
import { SocialLinks } from "@/components/social-links";
import { Item, LastChecked, LinkedText, PageHeader } from "@/components/ui";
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
          <p className="one-line">
            Get involved and take action with sustainably-minded organizations.{" "}
            <strong>
              Specific events can be found <Link href="/events">Here</Link>.
            </strong>
          </p>
          <ul className="cards">
            {allGroups.map((group) => (
              <Item
                key={group.id}
                id={group.id}
                title={group.title}
                href={group.signUpUrl}
                placeholder={group.status === "placeholder"}
                label={group.city}
                logo={group.logo}
                wrapLogo
              >
                <p>
                  <LinkedText text={group.summary} links={group.links} />
                </p>
                {(group.facebook || group.instagram) && (
                  <SocialLinks owner={group.title} links={{ Facebook: group.facebook, Instagram: group.instagram }} />
                )}
              </Item>
            ))}
          </ul>
        </section>
        <LastChecked items={allGroups} />
      </div>
    </>
  );
}
