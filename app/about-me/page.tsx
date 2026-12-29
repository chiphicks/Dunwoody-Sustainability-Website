import type { Metadata } from "next";
import Image from "next/image";
import Markdown from "react-markdown";
import { ContactEmail } from "@/components/contact";
import { WildflowerBand } from "@/components/meadow";
import { SocialLinks } from "@/components/social-links";
import { ContentLink, PageHeader } from "@/components/ui";
import { aboutText, site } from "@/lib/content";
import bikePhoto from "@/public/about/anne-hicks-bike.jpg";
import creekPhoto from "@/public/about/anne-hicks-creek.jpg";
import portrait from "@/public/about/anne-hicks-roof.jpg";
import yosemitePhoto from "@/public/about/anne-hicks-yosemite.jpg";

export const metadata: Metadata = { title: "About Anne" };

// One photo beside each section of content/about.md, in order.
const PHOTOS = [
  {
    src: bikePhoto,
    alt: "smiles in a white bike helmet and sunglasses, standing with a bicycle by a lake with mountains behind.",
    caption: "E-biking in Estes Park, Colorado",
  },
  {
    src: creekPhoto,
    alt: "sits on a rock beside a creek, reaching down to the water among fallen autumn leaves.",
    caption: "Island Ford Unit, Chattahoochee River National Recreation Area, Sandy Springs",
  },
];

export default async function AboutMe() {
  const { name, role, social } = site.contact;
  const profile = (await aboutText()).trim();
  const sections = profile.split(/^(?=## )/m);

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
              alt={`${name} smiles on a flat church roof where solar panel mounts are being installed.`}
              sizes="160px"
              preload
            />
          </>
        }
      >
        {role}
      </PageHeader>
      <div className="wrap section">
        {profile ? (
          sections.map((text, i) => (
            <section key={text} className="about">
              <div className="prose">
                <Markdown components={{ a: ContentLink }}>{text}</Markdown>
              </div>
              {PHOTOS[i] && (
                <figure>
                  <Image src={PHOTOS[i].src} alt={`${name} ${PHOTOS[i].alt}`} sizes="(max-width: 48rem) 100vw, 300px" />
                  <figcaption>{PHOTOS[i].caption}</figcaption>
                </figure>
              )}
            </section>
          ))
        ) : (
          <p className="placeholder-tag">Placeholder: profile coming soon</p>
        )}
        <section className="about-end">
          <div className="contact">
            <div>
              <h2>Email me</h2>
              <p>Write with a question, an idea, or an event or business I should list.</p>
              <p>
                <ContactEmail />
              </p>
            </div>
            <div>
              <h2>Follow me</h2>
              <SocialLinks owner={name} links={social} />
            </div>
          </div>
          <figure>
            <Image
              src={yosemitePhoto}
              alt={`${name} and three family members smile with their arms around each other on a high overlook, with a forested valley and granite cliffs behind.`}
              sizes="(max-width: 48rem) 100vw, 560px"
            />
            <figcaption>
              With my family at the top of the Upper Falls Trail in Yosemite National Park, California
            </figcaption>
          </figure>
        </section>
      </div>
    </>
  );
}
