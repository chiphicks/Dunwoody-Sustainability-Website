import type { Metadata } from "next";
import { ContactEmail } from "@/components/contact";
import { Item, PageHeader, Source } from "@/components/ui";
import { allGroups, site } from "@/lib/content";

export const metadata: Metadata = { title: "Get Involved" };

export default function GetInvolved() {
  return (
    <>
      <PageHeader title="Get Involved">Write to us, join a local group, or speak up at a public meeting.</PageHeader>
      <div className="wrap section">
        <section className="contact">
          <h2>Email {site.contact.name}</h2>
          <p>
            {site.contact.name} is a {site.contact.role}. Write with a question, an idea, or an event or shop we should
            list.
          </p>
          <p>
            <ContactEmail />
          </p>
        </section>
        <section>
          <h2>Groups and meetings</h2>
          <p>Sign-up links go to each organizer&apos;s own page.</p>
          <ul className="rows">
            {allGroups.map((group) => (
              <Item key={group.id} title={group.title} placeholder={group.status === "placeholder"} label={group.city}>
                <p>{group.summary}</p>
                {group.signUpUrl && (
                  <p>
                    <a href={group.signUpUrl}>Sign up with {group.title}</a>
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
