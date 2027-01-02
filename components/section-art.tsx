import type { ReactNode } from "react";
import { BrownEyedSusan, ButterflyWeed, Coneflower, Sun } from "@/components/meadow";

// Small drawings for the green bands on Green Businesses. Each one stands on
// the bottom edge of its band, at y = 150.

/** A tuft of arching grass. */
function Grass({ x, scale = 1 }: { x: number; scale?: number }) {
  return (
    <g transform={`translate(${x} 150) scale(${scale})`}>
      <path className="grass-back" d="M-6 0 Q-14 -44 -40 -58 M0 0 Q-2 -52 -18 -80 M6 0 Q10 -48 34 -66" />
      <path className="grass" d="M-4 0 Q-8 -34 -30 -40 M0 0 Q2 -50 8 -86 M4 0 Q12 -36 40 -42" />
    </g>
  );
}

/** The meadow flowers, sized so that their stems end at the bottom of the band. */
function Flowers({ children }: { children: ReactNode }) {
  return (
    <g className="meadow" transform="scale(0.4167)">
      {children}
    </g>
  );
}

/** A barn and crop rows beside a table set with a bowl of vegetables. */
function FarmToTable() {
  return (
    <g>
      <path className="canopy-light" d="M0 150 C6 118 44 108 78 108 C116 108 150 120 158 150 Z" />
      <path className="field-row" d="M24 140 Q76 118 134 141 M50 146 Q78 133 110 146" />
      <path className="can" d="M88 50 A13 13 0 0 1 114 50 V114 H88 Z" />
      <path className="can-top" d="M88 50 A13 13 0 0 1 114 50 Z" />
      <path className="tomato" d="M20 66 L34 44 L55 32 L76 44 L90 66 V116 H20 Z" />
      <path className="barn-trim" d="M14 69 L32 42 L55 28 L78 42 L96 69" />
      <path className="shop-wall" d="M47 50 H63 V64 H47 Z M38 80 H72 V116 H38 Z" />
      <path className="barn-door" d="M38 80 L72 116 M72 80 L38 116" />
      <path className="carrot" d="M222 88 L232 48 C235 40 247 43 246 52 L240 88 Z" />
      <path className="seedling-stem is-thin" d="M238 45 L232 28 M240 44 L243 25 M243 46 L254 31" />
      <path className="canopy" d="M182 90 C172 72 184 54 204 58 C218 62 222 78 216 92 Z" />
      <path className="canopy-light" d="M202 90 C198 72 208 64 220 66 C230 70 230 82 226 92 Z" />
      <circle className="tomato" cx="252" cy="78" r="14" />
      <path className="bag" d="M176 84 H272 C271 104 254 114 224 114 C194 114 177 104 176 84 Z" />
      <path className="bag-shade" d="M246 84 H272 C271 104 254 114 224 114 C238 108 245 98 246 84 Z" />
      <path className="wood" d="M172 120 H182 V150 H172 Z M266 120 H276 V150 H266 Z" />
      <rect className="wood-light" x="158" y="113" width="132" height="10" rx="3" />
    </g>
  );
}

/** Coneflowers and butterfly weed among native grasses, with a stone path. */
function NativeLandscape() {
  return (
    <g>
      <Grass x={50} scale={1.15} />
      <Grass x={172} scale={1.05} />
      <Grass x={250} scale={1.1} />
      <Flowers>
        <Coneflower x={190} y={150} />
        <Coneflower x={318} y={82} />
        <Coneflower x={560} y={116} />
        <ButterflyWeed x={458} y={232} />
      </Flowers>
      <Grass x={106} scale={0.6} />
      <Grass x={232} scale={0.55} />
      <path className="trunk" d="M0 150 C30 134 80 138 130 138 C190 138 250 132 300 150 Z" />
      <path className="can" d="M40 150 C38 138 48 129 62 130 C78 130 86 139 85 150 Z" />
      <path className="can-top" d="M46 140 C50 133 60 131 68 134 C62 139 54 139 46 140 Z" />
      <path className="stone-dark" d="M112 146 a16 5 0 1 0 32 0 a16 5 0 1 0 -32 0 M154 144 a15 4.5 0 1 0 30 0 a15 4.5 0 1 0 -30 0 M194 146 a15 4.5 0 1 0 30 0 a15 4.5 0 1 0 -30 0" />
    </g>
  );
}

/** Three native plants in clay pots. */
function PottedNatives() {
  return (
    <g>
      <Flowers>
        <ButterflyWeed x={130} y={150} />
        <Coneflower x={360} y={76} />
        <BrownEyedSusan x={590} y={96} />
      </Flowers>
      {[54, 150, 246].map((x) => (
        <g key={x}>
          <path className="cal-top" d={`M${x - 24} 116 H${x + 24} L${x + 17} 150 H${x - 17} Z`} />
          <rect className="carrot" x={x - 28} y="106" width="56" height="12" rx="3" />
        </g>
      ))}
    </g>
  );
}

/** A truck coming for a bucket of food scraps. */
function PickupTruck() {
  return (
    <g>
      <path className="canopy" d="M30 82 C22 66 34 54 52 58 C56 72 50 84 30 82 Z" />
      <circle className="tomato" cx="66" cy="76" r="13" />
      <path className="egg" d="M76 88 C72 74 82 66 91 70 C99 74 99 84 95 90 Z" />
      <path className="bucket-handle" d="M24 92 C10 122 40 130 62 128" />
      <path className="wood-light" d="M20 90 H100 L92 150 H28 Z" />
      <path className="wood" d="M80 90 H100 L92 150 H74 Z" />
      <rect className="trunk" x="16" y="83" width="88" height="10" rx="4" />
      <path className="fridge-leaf" d="M48 128 C44 110 54 102 72 102 C73 118 64 130 48 128 Z" />
      <rect className="fridge-light" x="126" y="36" width="104" height="94" rx="5" />
      <path className="fridge-dark" d="M126 118 H292 V132 H126 Z" />
      <path className="cal-top" d="M234 62 H262 C268 62 272 65 275 70 L290 94 C292 97 292 99 292 102 V122 H234 Z" />
      <path className="shop-glass" d="M243 71 H260 C263 71 265 72 267 75 L278 95 H243 Z" />
      <rect className="sun-light" x="284" y="104" width="8" height="9" rx="2" />
      <path className="fridge-leaf" d="M158 104 C150 74 168 56 202 54 C204 86 188 108 158 104 Z" />
      <path className="fridge-vein" d="M152 112 C162 94 174 82 190 70" />
      {[156, 258].map((x) => (
        <g key={x}>
          <circle className="tire" cx={x} cy="132" r="18" />
          <circle className="can" cx={x} cy="132" r="8" />
        </g>
      ))}
    </g>
  );
}

/** A jar and a pump bottle, both ready to fill again. */
function RefillJars() {
  return (
    <g>
      <rect className="wood-light" x="86" y="26" width="70" height="16" rx="4" />
      <path className="shop-glass" d="M90 44 H152 C152 54 162 56 162 68 V138 A12 12 0 0 1 150 150 H92 A12 12 0 0 1 80 138 V68 C80 56 90 54 90 44 Z" />
      <path className="aster-fill" d="M80 84 Q100 76 121 84 T162 84 V138 A12 12 0 0 1 150 150 H92 A12 12 0 0 1 80 138 Z" />
      <rect className="cal-page" x="94" y="98" width="54" height="34" rx="4" />
      <path className="canopy" d="M108 126 C104 110 114 103 134 103 C135 118 124 128 108 126 Z" />
      <path className="fridge-dark" d="M196 22 H232 C240 22 243 27 243 35 H232 V32 H219 V56 H209 V32 H196 Z" />
      <rect className="fridge-dark" x="200" y="52" width="28" height="14" rx="3" />
      <path className="fridge-light" d="M194 66 H234 C246 66 252 74 252 84 V138 A12 12 0 0 1 240 150 H188 A12 12 0 0 1 176 138 V84 C176 74 182 66 194 66 Z" />
      <rect className="cal-page" x="188" y="92" width="52" height="36" rx="4" />
      <path className="drop" d="M214 97 C222 107 226 112 226 117 A12 9 0 0 1 202 117 C202 112 206 107 214 97 Z" />
    </g>
  );
}

const SHIRT = "M-12 0 Q0 9 12 0 L34 12 L27 34 L19 30 V72 H-19 V30 L-27 34 L-34 12 Z";

/** Clothes on a rail. */
function ClothesRail() {
  return (
    <g>
      <path className="rail" d="M38 150 V20 H262 V150 M22 148 H54 M246 148 H278" />
      {[
        { x: 84, color: "bag" },
        { x: 150, color: "carrot" },
        { x: 216, color: "cart" },
      ].map(({ x, color }) => (
        <g key={x} transform={`translate(${x} 20)`}>
          <path className="hanger" d="M0 24 V13 C9 10 8 -3 0 -4 M-24 36 L0 22 L24 36" />
          <path className={color} transform="translate(0 28)" d={SHIRT} />
        </g>
      ))}
      <path className="fridge-leaf" d="M142 96 C138 80 147 73 162 73 C163 88 156 98 142 96 Z" />
    </g>
  );
}

/** A solar panel under the sun, charging a battery. */
function SolarAndBattery() {
  return (
    <g>
      <g transform="translate(40 42) scale(0.42)">
        <Sun x={0} y={0} />
      </g>
      <path className="rail" d="M132 104 V150 M112 148 H152" />
      <path className="panel" d="M88 46 H198 L178 122 H60 Z" />
      <path className="panel-line is-wide" d="M125 46 L99 122 M161 46 L139 122 M79 71 H191 M70 97 H185" />
      <path className="cable" d="M166 122 C168 144 196 140 214 134" />
      <rect className="can" x="230" y="26" width="28" height="16" rx="4" />
      <rect className="fridge-light" x="212" y="38" width="64" height="112" rx="9" />
      <path className="cal-top" d="M221 38 H267 A9 9 0 0 1 276 47 V68 H212 V47 A9 9 0 0 1 221 38 Z" />
      <path className="sign-line" d="M244 45 V61 M236 53 H252" />
      <path className="sun-light" d="M246 78 L226 113 H240 L234 142 L262 103 H248 L256 78 Z" />
    </g>
  );
}

/**
 * One drawing for each category, by its id in lib/sections.ts, with where it
 * starts and ends so that it sits right beside the category's name.
 */
const SECTION_ART: Record<string, { from: number; to: number; art: ReactNode }> = {
  "food-and-beverage": { from: 0, to: 292, art: <FarmToTable /> },
  "lawn-care": { from: 0, to: 300, art: <NativeLandscape /> },
  "native-plant-nurseries": { from: 24, to: 276, art: <PottedNatives /> },
  "pickup-services": { from: 14, to: 294, art: <PickupTruck /> },
  refilleries: { from: 78, to: 254, art: <RefillJars /> },
  secondhand: { from: 16, to: 284, art: <ClothesRail /> },
  solar: { from: 0, to: 278, art: <SolarAndBattery /> },
};

export function SectionArt({ id }: { id: string }) {
  const drawing = SECTION_ART[id];
  if (!drawing) return null;
  const { from, to, art } = drawing;
  return (
    <svg className="section-art" viewBox={`${from} 0 ${to - from} 150`} aria-hidden="true">
      {art}
    </svg>
  );
}
