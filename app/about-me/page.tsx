import type { Metadata } from "next";
import Image from "next/image";
import Markdown from "react-markdown";
import { ContactEmail } from "@/components/contact";
import { WildflowerBand } from "@/components/meadow";
import { PageHeader } from "@/components/ui";
import { aboutText, site } from "@/lib/content";
import portrait from "@/public/about/anne-hicks.jpg";
import bikePhoto from "@/public/about/anne-hicks-bike.jpg";

export const metadata: Metadata = { title: "About Anne" };

export default async function AboutMe() {
  const { name, role, social } = site.contact;
  const profile = (await aboutText()).trim();

  return (
    <>
      <PageHeader
        title="About Anne"
        art={
          <>
            <WildflowerBand />
            <Image
              className="header-photo"
              src={portrait}
              alt={`${name} smiles outdoors in sunglasses and a gray T-shirt that reads Solarize Dunwoody.`}
              sizes="160px"
              preload
            />
          </>
        }
      >
        {name}, {role}
      </PageHeader>
      <div className="wrap section">
        <section className="about">
          <Image
            src={bikePhoto}
            alt={`${name} smiles in a white bike helmet and sunglasses, standing with a bicycle by a lake with mountains behind.`}
            sizes="(max-width: 48rem) 100vw, 320px"
          />
          <div>
            <h2>Background</h2>
            {profile ? (
              <div className="prose">
                <Markdown>{profile}</Markdown>
              </div>
            ) : (
              <p className="placeholder-tag">Placeholder: profile coming soon</p>
            )}
          </div>
        </section>
        <section className="contact">
          <h2>Email {name}</h2>
          <p>Write with a question, an idea, or an event or business we should list.</p>
          <p>
            <ContactEmail />
          </p>
          <h3>Follow {name}</h3>
          <p className="social">
            {Object.entries(social).map(([network, url]) => (
              <a key={network} href={url} aria-label={`${network}: ${name}`}>
                {network}
              </a>
            ))}
          </p>
        </section>
      </div>
    </>
  );
}
