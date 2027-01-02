import type { ReactNode } from "react";
import { Sun } from "@/components/meadow";
import { Cardinal } from "@/components/wildlife";

const HEART = "M50 84 C14 60 8 42 14 28 C22 12 42 14 50 30 C58 14 78 12 86 28 C92 42 86 60 50 84 Z";
const CLOUD = "M24 58 C8 58 6 38 22 36 C22 18 46 12 54 26 C68 18 84 28 80 42 C94 44 92 58 78 58 Z";

/** What trees do for us, with a small drawing for each. The first four go on the left. */
const BENEFITS: { text: string; art: ReactNode }[] = [
  {
    text: "Better mental health",
    art: (
      <>
        <path className="tomato" d={HEART} />
        <path className="benefit-line is-white" d="M34 48 C38 58 62 58 66 48 M38 36 V38 M62 36 V38" />
      </>
    ),
  },
  {
    text: "Lower energy bills",
    art: (
      <>
        <path className="wood-light" d="M22 46 H78 V86 H22 Z" />
        <path className="tomato" d="M10 50 L50 14 L90 50 L82 56 L50 28 L18 56 Z" />
        <path className="sun-light" d="M54 42 L36 66 H48 L44 82 L64 58 H52 Z" />
      </>
    ),
  },
  {
    text: "Cleaner air",
    art: (
      <path
        className="benefit-line is-sky"
        d="M8 38 H56 C74 38 74 16 58 16 C50 16 46 22 48 28 M8 52 H76 C94 52 94 30 80 32 M8 66 H54 C72 66 72 88 56 88 C48 88 44 82 46 76"
      />
    ),
  },
  { text: "Food and shelter for wildlife", art: <Cardinal x={54} y={74} scale={0.78} /> },
  {
    text: "Less noise",
    art: (
      <>
        <path className="benefit-grey" d="M10 38 H28 L54 16 V84 L28 62 H10 Z" />
        <path className="benefit-line is-orange" d="M66 38 L88 62 M88 38 L66 62" />
      </>
    ),
  },
  { text: "Shade on hot days", art: <g transform="translate(50 50) scale(0.48)"><Sun x={0} y={0} /></g> },
  {
    text: "Less stormwater runoff",
    art: (
      <>
        <path className="benefit-grey" d={CLOUD} />
        <path className="benefit-line is-sky" d="M30 68 L26 80 M50 68 L46 88 M70 68 L66 80" />
      </>
    ),
  },
  {
    text: "Less carbon dioxide",
    art: (
      <>
        <path className="benefit-grey" d={CLOUD} />
        <text className="benefit-co2" x="50" y="52" textAnchor="middle">
          CO₂
        </text>
        <path className="benefit-line is-green" d="M50 66 V88 M40 79 L50 90 L60 79" />
      </>
    ),
  },
];

/** Our own picture of the benefits of trees. The words are real text, so they can be searched and read aloud. */
export function TreeBenefits() {
  return (
    <figure className="tree-benefits">
      <figcaption>The benefits of trees</figcaption>
      <svg className="benefit-tree" viewBox="0 0 300 330" aria-hidden="true">
        <ellipse className="benefit-ground" cx="150" cy="306" rx="128" ry="16" />
        <path className="trunk" d="M128 306 C138 260 138 226 132 176 H170 C164 226 164 260 176 306 C164 300 158 304 152 308 C146 303 138 300 128 306 Z" />
        <path className="branch" d="M144 214 C132 190 112 178 92 168 M158 206 C170 184 190 174 210 164" />
        <circle className="canopy" cx="74" cy="148" r="58" />
        <circle className="canopy" cx="226" cy="148" r="58" />
        <circle className="canopy" cx="106" cy="86" r="62" />
        <circle className="canopy" cx="194" cy="86" r="62" />
        <circle className="canopy" cx="150" cy="140" r="58" />
        <circle className="canopy-light" cx="150" cy="58" r="40" />
        <circle className="canopy-light" cx="88" cy="88" r="34" />
        <circle className="canopy-light" cx="212" cy="92" r="34" />
        <circle className="canopy-light" cx="58" cy="150" r="27" />
        <circle className="canopy-light" cx="242" cy="152" r="27" />
        <circle className="canopy-light" cx="148" cy="140" r="30" />
      </svg>
      <ul>
        {BENEFITS.map(({ text, art }) => (
          <li key={text}>
            <svg viewBox="0 0 100 100" aria-hidden="true">
              {art}
            </svg>
            {text}
          </li>
        ))}
      </ul>
    </figure>
  );
}
