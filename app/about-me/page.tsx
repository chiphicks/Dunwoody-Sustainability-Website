import type { Metadata } from "next";
import Markdown from "react-markdown";
import { ContactEmail } from "@/components/contact";
import { PageHeader } from "@/components/ui";
import { aboutText, site } from "@/lib/content";

export const metadata: Metadata = { title: "About Me" };

export default async function AboutMe() {
  const { name, role } = site.contact;
  const profile = (await aboutText()).trim();

  return (
    <>
      <PageHeader title="About Me">
        {name}, {role}
      </PageHeader>
      <div className="wrap section">
        <section>
          <h2>My background</h2>
          {profile ? (
            <div className="prose">
              <Markdown>{profile}</Markdown>
            </div>
          ) : (
            <p className="placeholder-tag">Placeholder: profile coming soon</p>
          )}
        </section>
        <section className="contact">
          <h2>Email {name}</h2>
          <p>Write with a question, an idea, or an event or shop we should list.</p>
          <p>
            <ContactEmail />
          </p>
        </section>
      </div>
    </>
  );
}
