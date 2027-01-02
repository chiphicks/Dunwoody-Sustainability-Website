import type { StaticImageData } from "next/image";
import Image from "next/image";
import { BrownEyedSusan, ButterflyWeed, Coneflower, GeorgiaAster } from "@/components/meadow";
import { LinkedText } from "@/components/ui";
import { Monarch } from "@/components/wildlife";
import { gardenSpotlight } from "@/lib/content";

/** A stage light shining on a bed of native wildflowers at dusk. */
function SpotlightArt() {
  return (
    <svg
      className="meadow spotlight-art"
      viewBox="0 0 400 210"
      role="img"
      aria-label="Drawing of a stage light shining on a garden of native wildflowers: a Georgia aster, purple coneflowers, butterfly weed and brown-eyed Susans, with a monarch butterfly"
    >
      <rect className="spotlight-dusk" width="400" height="210" />
      <path className="spotlight-beam" d="M68 63 L90 27 L400 110 V186 H106 Z" />
      <path className="spotlight-ground" d="M0 180 C90 166 300 164 400 178 V210 H0 Z" />
      <ellipse className="spotlight-pool" cx="254" cy="186" rx="150" ry="15" />
      <g transform="translate(136 21) scale(0.46)">
        <GeorgiaAster x={38} y={206} />
        <Coneflower x={124} y={166} />
        <ButterflyWeed x={206} y={242} />
        <BrownEyedSusan x={298} y={158} />
        <Coneflower x={400} y={212} />
        <ButterflyWeed x={466} y={244} />
      </g>
      <Monarch x={236} y={92} scale={0.5} turn={24} />
      <path className="spotlight-arm" d="M52 0 V28" />
      <g transform="translate(52 28) rotate(32)">
        <rect className="spotlight-lamp" x="-22" y="-17" width="42" height="34" rx="9" />
        <path className="spotlight-lamp" d="M16 -16 L32 -22 V22 L16 16 Z" />
        <ellipse className="spotlight-lens" cx="32" cy="0" rx="5" ry="21" />
      </g>
    </svg>
  );
}

/** The green box beside the native plants article's sources, with one garden's photo from content/spotlight.json. */
export async function GardenSpotlight() {
  const { status, title, summary, file, alt, credit, links } = gardenSpotlight;
  // Importing the file gives Next.js its width and height, so nothing is cropped.
  const photo: StaticImageData | null = file ? (await import(`@/public/gallery/${file}`)).default : null;

  return (
    <section className="spotlight">
      <SpotlightArt />
      <div>
        <h2 id="native-garden-spotlight">Native Garden Spotlight</h2>
        <figure>
          {photo ? (
            <Image src={photo} alt={alt ?? ""} sizes="(max-width: 60rem) 100vw, 350px" />
          ) : (
            <div className="frame">
              <p className="placeholder-tag">Placeholder, photo to come</p>
            </div>
          )}
          <figcaption>
            {status === "verified" && <strong>{title}</strong>}
            <LinkedText text={summary} links={links} />
            {credit && <span> Photo: {credit}</span>}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
