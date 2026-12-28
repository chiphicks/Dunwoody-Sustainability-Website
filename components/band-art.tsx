import type { ReactNode } from "react";
import { BrownEyedSusan, ButterflyWeed, Coneflower, GeorgiaAster, Sun } from "@/components/meadow";
import { BumbleBee, Cardinal, Hummingbird, Pine, RedOak, Swallowtail } from "@/components/wildlife";

/** Sets wildflowers, which are drawn with their roots at y = 360, onto the hill. */
function Flowers({ children }: { children: ReactNode }) {
  return <g transform="translate(0 -52) scale(0.72)">{children}</g>;
}

/** An efficient refrigerator with a leaf on its door, standing on the hill. */
function Refrigerator() {
  return (
    <g transform="translate(206 74)">
      <path className="fridge-dark" d="M8 126 H22 V136 H8 Z M62 126 H76 V136 H62 Z" />
      <rect className="fridge-light" width="84" height="130" rx="9" />
      <path className="fridge-shade" d="M66 0 H75 A9 9 0 0 1 84 9 V121 A9 9 0 0 1 75 130 H66 Z" />
      <path className="fridge-dark" d="M0 43 H84 V47 H0 Z" />
      <rect className="fridge-dark" x="10" y="17" width="6" height="18" rx="3" />
      <rect className="fridge-dark" x="10" y="56" width="6" height="32" rx="3" />
      <path className="fridge-leaf" d="M28 108 C22 84 38 70 62 70 C64 94 52 110 28 108 Z" />
      <path className="fridge-vein" d="M24 114 C32 100 42 90 54 80" />
    </g>
  );
}

/** A wall calendar page with one day marked by a leaf. */
function Calendar() {
  return (
    <g transform="translate(92 36) rotate(-5 66 66) scale(1.58)">
      <rect className="cal-page" width="84" height="84" rx="8" />
      <path className="cal-top" d="M8 0 H76 A8 8 0 0 1 84 8 V24 H0 V8 A8 8 0 0 1 8 0 Z" />
      <path className="cal-ring" d="M24 -7 V9 M60 -7 V9" />
      <path className="cal-days" d="M15 38 H69 M15 54 H33 M15 70 H33" />
      <path className="canopy-light" d="M42 76 C38 56 50 47 72 46 C74 66 62 78 42 76 Z" />
      <path className="cal-vein" d="M39 80 C46 68 54 60 64 54" />
    </g>
  );
}

/** Someone in a sun hat, kneeling to plant a young tree. */
function TreePlanter() {
  return (
    <g>
      <path className="planter-back-leg" d="M148 158 L152 194 L118 196" />
      <path className="planter-boot" d="M122 196 L108 196 M196 198 L212 198" />
      <path className="trunk-shade" d="M218 202 C224 188 238 184 250 184 C264 184 276 190 282 202 Z" />
      <path className="planter-trunk" d="M250 190 V104" />
      <circle className="canopy" cx="250" cy="78" r="32" />
      <circle className="canopy" cx="226" cy="98" r="21" />
      <circle className="canopy" cx="274" cy="98" r="21" />
      <circle className="canopy-light" cx="242" cy="68" r="18" />
      <circle className="canopy-light" cx="268" cy="92" r="12" />
      <circle className="canopy-light" cx="222" cy="94" r="11" />
      <path className="planter-leg" d="M148 160 L190 158 L196 194" />
      <path className="planter-shirt" d="M150 156 L170 118" />
      <path className="planter-skin-line" d="M172 118 L178 104" />
      <circle className="planter-skin" cx="182" cy="92" r="14" />
      <path className="sun-light" d="M166 84 C166 66 194 62 198 80 Z" />
      <path className="planter-brim" d="M154 88 L210 78" />
      <path className="planter-skin-line" d="M200 146 L244 146" />
      <path className="planter-sleeve" d="M172 122 L186 144 L204 146" />
    </g>
  );
}

// One scene for each page. Most use the plants and animals in the Home page drawing.
const SCENES = {
  events: (
    <>
      <Flowers>
        <ButterflyWeed x={64} y={236} />
        <ButterflyWeed x={386} y={214} />
      </Flowers>
      <Calendar />
    </>
  ),
  learn: (
    <>
      <Flowers>
        <Coneflower x={106} y={160} />
        <Coneflower x={226} y={112} />
        <Coneflower x={346} y={176} />
      </Flowers>
      <BumbleBee x={78} y={32} turn={-10} />
    </>
  ),
  policy: (
    <>
      <Sun x={96} y={96} />
      <Refrigerator />
    </>
  ),
  businesses: (
    <>
      <Flowers>
        <BrownEyedSusan x={128} y={150} />
        <BrownEyedSusan x={262} y={110} />
        <BrownEyedSusan x={384} y={206} />
      </Flowers>
      <Swallowtail x={282} y={42} scale={0.64} turn={16} />
    </>
  ),
  involved: (
    <>
      <Flowers>
        <GeorgiaAster x={34} y={196} />
        <GeorgiaAster x={104} y={156} />
      </Flowers>
      <BumbleBee x={116} y={44} scale={0.8} turn={10} />
      <TreePlanter />
    </>
  ),
  links: (
    <>
      <Flowers>
        <ButterflyWeed x={76} y={226} />
        <Coneflower x={170} y={146} />
        <ButterflyWeed x={262} y={240} />
      </Flowers>
      <Hummingbird x={206} y={66} scale={1.1} />
    </>
  ),
  gallery: (
    <>
      <g transform="translate(-70 -4) scale(0.36)">
        <RedOak />
      </g>
      <Cardinal x={74} y={103} scale={0.55} />
    </>
  ),
  search: (
    <>
      <Pine x={196} y={206} scale={0.9} />
      <Pine x={250} y={206} scale={1.1} />
      <path className="trunk" d="M82 146 H132 L140 212 H74 Z" />
      <Cardinal x={106} y={139} scale={0.9} />
    </>
  ),
};

/** The drawing at the right of a page's green band. It is decoration, so screen readers skip it. */
export function BandArt({ scene }: { scene: keyof typeof SCENES }) {
  return (
    <svg className="meadow band-art" viewBox="0 0 320 220" aria-hidden="true">
      <path className="band-hill" d="M-6000 200 H-1600 C-1000 178 -500 206 0 194 C120 190 220 200 320 192 C900 178 1500 204 2200 190 H6000 V240 H-6000 Z" />
      {SCENES[scene]}
      <path className="band-hill-near" d="M-6000 210 H-1600 C-900 198 -400 214 0 205 C100 202 220 210 320 204 C900 194 1500 212 2200 202 H6000 V240 H-6000 Z" />
    </svg>
  );
}
