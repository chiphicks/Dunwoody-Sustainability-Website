import type { Metadata } from "next";
import Image from "next/image";
import Markdown from "react-markdown";
import { ContactEmail } from "@/components/contact";
import { WildflowerRow } from "@/components/meadow";
import { MountainBand } from "@/components/mountain-band";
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
            <MountainBand />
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
                {i === 0 && <WildflowerRow />}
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
              <p>
                <strong className="lead-in">Email me</strong> with a question, an idea, or an event or business I should
                list.
              </p>
              <p>
                <ContactEmail />
              </p>
            </div>
            <div>
              <h2>Follow me</h2>
              <SocialLinks owner={name} links={social} />
            </div>
          </div>
          <figure className="about-end-photo">
            <Image
              src={yosemitePhoto}
              alt={`${name} and three family members smile with their arms around each other on a high overlook, with a forested valley and granite cliffs behind.`}
              sizes="(max-width: 48rem) 100vw, 560px"
            />
            <figcaption>
              With my family at the top of the Upper Falls Trail in Yosemite National Park, California
            </figcaption>
          </figure>
          <figure className="closing-quote">
            <svg viewBox="100 0 122 122" aria-hidden="true">
              <path className="quote-soil" d="M112 118 C124 94 196 94 208 118 Z" />
              <path className="seedling-stem" d="M160 102 C158 86 161 74 160 58" />
              <path className="canopy" d="M160 62 C138 66 116 54 110 28 C138 24 158 38 160 62 Z" />
              <path className="canopy-light" d="M160 58 C160 28 182 10 212 12 C210 40 190 58 160 58 Z" />
            </svg>
            <div>
              <blockquote>
                <p>
                  &ldquo;Unless someone like you cares a whole awful lot, nothing is going to get better. It&rsquo;s not.&rdquo;
                </p>
              </blockquote>
              <figcaption>
                Dr. Seuss, <cite>The Lorax</cite>
              </figcaption>
            </div>
          </figure>
        </section>
      </div>
    </>
  );
}
