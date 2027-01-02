import type { ReactNode } from "react";
import { SectionArt } from "@/components/section-art";
import { ButterflyWeed, Coneflower, Sun } from "@/components/meadow";
import { SmallOak } from "@/components/wildlife";

/** A small red oak with coneflowers and butterfly weed. */
function NativePlants() {
  return (
    <g>
      <SmallOak x={-93} y={19} scale={0.3} />
      <g transform="translate(0 -52) scale(0.72)">
        <Coneflower x={270} y={206} />
        <ButterflyWeed x={338} y={240} />
        <Coneflower x={396} y={146} />
      </g>
    </g>
  );
}

const SLATS = [0, 1, 2, 3, 4];

/** A slatted wooden bin with food scraps going in, and a sprout beside it. */
function CompostBin() {
  return (
    <g>
      <path className="trunk-shade" d="M62 118 C72 92 96 82 120 88 C140 72 176 80 194 118 Z" />
      <path className="canopy" d="M74 104 C68 84 80 70 100 70 C102 90 92 104 74 104 Z" />
      <path className="carrot" d="M140 104 L150 72 C153 65 164 68 163 76 L156 106 Z" />
      <path className="seedling-stem is-thin" d="M156 69 L152 54 M158 69 L161 51 M160 70 L171 58" />
      <path className="egg" d="M172 108 C168 92 178 82 188 86 C198 90 200 102 194 112 L188 104 L183 111 L178 103 Z" />
      <circle className="tomato" cx="120" cy="92" r="14" />
      <path className="seedling-stem is-thin" d="M120 80 L124 72" />
      <g transform="rotate(-16 118 40)">
        <path className="seedling-stem is-thin" d="M118 18 L121 8" />
        <path className="egg" d="M106 20 H130 C120 32 120 46 130 58 H106 C116 46 116 32 106 20 Z" />
        <path className="tomato" d="M100 22 C104 12 113 14 118 17 C123 14 132 12 136 22 C126 27 110 27 100 22 Z M102 57 C110 52 126 52 134 57 C131 67 123 66 118 63 C113 66 105 67 102 57 Z" />
        <path className="trunk-shade" d="M118 34 C121 37 121 42 118 44 C115 42 115 37 118 34 Z" />
      </g>
      <path className="canopy-light" d="M170 40 C168 24 180 14 198 16 C198 32 188 42 170 40 Z" />
      <path className="trunk-shade" d="M52 100 H66 V206 H52 Z M190 100 H204 V206 H190 Z" />
      {SLATS.map((i) => (
        <rect key={i} className={i % 2 ? "wood" : "wood-light"} x="46" y={108 + i * 19} width="164" height="15" rx="2.5" />
      ))}
      <path className="trunk-shade" d="M222 206 C230 184 248 180 260 180 C274 180 290 186 298 206 Z" />
      <path className="seedling-stem" d="M260 184 C258 170 261 158 260 144" />
      <path className="canopy" d="M260 150 C242 152 228 142 224 124 C244 122 258 132 260 150 Z" />
      <path className="canopy-light" d="M260 144 C260 124 276 112 298 114 C297 134 282 146 260 144 Z" />
    </g>
  );
}

/** A blue cart with a plastic bottle, a can and paper, beside a stack of flattened cardboard. */
function RecyclingBin() {
  return (
    <g>
      <path className="bottle" d="M88 118 V74 C88 62 98 60 98 48 V38 H114 V48 C114 60 124 62 124 74 V118 Z" />
      <path className="cal-page" d="M88 80 H124 V98 H88 Z" />
      <rect className="cal-top" x="96" y="28" width="20" height="12" rx="2.5" />
      <g transform="rotate(8 148 90)">
        <rect className="can" x="132" y="58" width="34" height="62" rx="4" />
        <path className="tomato" d="M132 72 H166 V104 H132 Z" />
        <ellipse className="can-top" cx="149" cy="60" rx="17" ry="5" />
      </g>
      <g transform="rotate(12 190 90)">
        <path className="cal-page" d="M172 52 H208 V120 H172 Z" />
        <path className="page-lines" d="M180 64 H200 M180 76 H200 M180 88 H194" />
      </g>
      <rect className="cart-dark" x="68" y="104" width="148" height="16" rx="5" />
      <path className="cart" d="M76 120 H208 L200 200 A7 7 0 0 1 193 206 H91 A7 7 0 0 1 84 200 Z" />
      <path className="cart-shade" d="M184 120 H208 L200 200 A7 7 0 0 1 193 206 H177 Z" />
      <g transform="translate(138 163) scale(1.15)">
        {[0, 120, 240].map((turn) => (
          <g key={turn} transform={`rotate(${turn})`}>
            <path className="recycle-line" d="M-9.5 -16.5 A19 19 0 0 1 16.5 -9.5" />
            <path className="cal-page" d="M21.5 -0.8 L24 -13.8 L8.6 -5 Z" />
          </g>
        ))}
      </g>
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} className={i % 2 ? "wood" : "wood-light"} x={224 + (i % 3) * 3} y={196 - i * 11} width="76" height="10" rx="1.5" />
      ))}
      <path className="tape-line" d="M264 206 V152" />
    </g>
  );
}

/** A small house with lit windows beside a glowing bulb with a leaf inside. */
function EfficientHome() {
  return (
    <g>
      <path className="trunk-shade" d="M136 62 H156 V104 H136 Z" />
      <path className="shop-wall" d="M48 118 L108 68 L168 118 V206 H48 Z" />
      <path className="cal-top" d="M108 48 L186 113 L176 125 L108 69 L40 125 L30 113 Z" />
      <rect className="fridge-dark" x="94" y="152" width="30" height="54" rx="3" />
      <circle className="sun-shade" cx="117" cy="181" r="2.8" />
      <path className="fridge-dark" d="M58 136 h28 v32 h-28 Z M132 136 h28 v32 h-28 Z" />
      <path className="sun-light" d="M62 140 h9 v11 h-9 Z M73 140 h9 v11 h-9 Z M62 153 h9 v11 h-9 Z M73 153 h9 v11 h-9 Z M136 140 h9 v11 h-9 Z M147 140 h9 v11 h-9 Z M136 153 h9 v11 h-9 Z M147 153 h9 v11 h-9 Z" />
      <circle className="fridge-dark" cx="108" cy="110" r="12" />
      <circle className="sun-light" cx="108" cy="110" r="8" />
      <path className="bulb-rays" d="M244 24 V12 M288 42 L297 33 M200 42 L191 33 M306 84 H318 M289 126 L298 135" />
      <path className="sun-light" d="M224 140 C224 122 202 112 202 84 A42 42 0 0 1 286 84 C286 112 264 122 264 140 Z" />
      <path className="sun-shade" d="M264 140 C264 122 286 112 286 84 A42 42 0 0 0 262 46 C274 78 258 112 248 140 Z" />
      <path className="canopy" d="M226 108 C218 82 232 68 262 68 C264 94 252 110 226 108 Z" />
      <path className="canopy-vein" d="M222 114 C230 100 240 90 252 80" />
      <path className="can" d="M224 144 H264 V152 H224 Z M226 156 H262 V164 H226 Z" />
      <path className="fridge-dark" d="M230 168 H258 L252 178 H236 Z" />
    </g>
  );
}

/** A small car plugged into a charger. */
function ElectricCar() {
  return (
    <g>
      <rect className="fridge-dark" x="246" y="72" width="48" height="134" rx="8" />
      <rect className="shop-glass" x="254" y="82" width="32" height="24" rx="3" />
      <path className="sun-light" d="M273 116 L257 142 H268 L264 162 L283 134 H272 Z" />
      <path className="cable" d="M247 128 C222 128 244 192 226 192 C212 192 230 156 208 156" />
      <path className="fridge-light" d="M28 188 C18 188 16 178 17 164 C18 150 30 144 52 141 L82 112 C89 105 97 102 108 102 H146 C159 102 168 107 175 115 L194 139 C208 141 213 149 213 162 V180 C213 185 210 188 204 188 Z" />
      <path className="fridge-shade" d="M17 168 H213 V180 C213 185 210 188 204 188 H28 C20 188 17 180 17 168 Z" />
      <path className="shop-glass" d="M70 140 L92 118 C96 114 101 112 107 112 H120 V140 Z M129 112 H146 C155 112 161 115 166 121 L181 140 H129 Z" />
      <path className="fridge-leaf" d="M100 165 C97 152 105 146 120 146 C121 158 114 166 100 165 Z" />
      <path className="sun-light" d="M19 152 C24 148 30 147 36 147 C36 155 29 159 18 159 Z" />
      <path className="tomato" d="M204 146 C210 149 212 153 212 160 H204 Z" />
      {[62, 170].map((x) => (
        <g key={x}>
          <circle className="tire" cx={x} cy="187" r="20" />
          <circle className="can" cx={x} cy="187" r="10" />
        </g>
      ))}
    </g>
  );
}

const PANELS = [0, 1].flatMap((row) => [0, 1, 2, 3].map((column) => ({ row, column })));

/** A point on the sloping roof: u runs from the left edge (0) to the right (1). */
const onRoof = (u: number, y: number) => {
  const spread = (y - 82) / 2;
  return `${(96 - spread + u * (172 + 2 * spread)).toFixed(1)} ${y}`;
};

/** A house with solar panels on the roof, under the Home page sun. */
function SolarHome() {
  return (
    <g>
      <g transform="translate(48 60) scale(0.56)">
        <Sun x={0} y={0} />
      </g>
      <rect className="shop-wall" x="78" y="152" width="208" height="54" />
      <path className="cal-top" d={`M${onRoof(0, 82)} L${onRoof(1, 82)} L${onRoof(1, 156)} L${onRoof(0, 156)} Z`} />
      {PANELS.map(({ row, column }) => {
        const left = 0.08 + column * 0.215;
        const right = left + 0.195;
        const top = 90 + row * 30;
        const middle = (left + right) / 2;
        return (
          <g key={`${row}-${column}`}>
            <path className="panel" d={`M${onRoof(left, top)} L${onRoof(right, top)} L${onRoof(right, top + 27)} L${onRoof(left, top + 27)} Z`} />
            <path
              className="panel-line"
              d={`M${onRoof(middle, top)} L${onRoof(middle, top + 27)} M${onRoof(left, top + 13)} L${onRoof(right, top + 13)}`}
            />
          </g>
        );
      })}
      <rect className="fridge-dark" x="166" y="166" width="26" height="40" rx="2" />
      <circle className="sun-shade" cx="186" cy="187" r="2.4" />
      <path className="fridge-dark" d="M100 168 h42 v24 h-42 Z M216 168 h42 v24 h-42 Z" />
      <path className="shop-glass" d="M104 172 h15 v16 h-15 Z M123 172 h15 v16 h-15 Z M220 172 h15 v16 h-15 Z M239 172 h15 v16 h-15 Z" />
    </g>
  );
}

/** One drawing for each Learn article, by its file name in content/guides. */
export const GUIDE_ART: Record<string, ReactNode> = {
  "native-plants": <NativePlants />,
  composting: <CompostBin />,
  recycling: <RecyclingBin />,
  "energy-efficiency": <EfficientHome />,
  "electric-vehicles": <ElectricCar />,
  solar: <SolarHome />,
};

/** A shade tree with a coneflower and butterfly weed. */
function PlantsAndTrees() {
  return (
    <g>
      <path className="trunk" d="M88 206 C93 176 93 150 90 118 H110 C107 150 107 176 112 206 Z" />
      <circle className="canopy" cx="64" cy="102" r="34" />
      <circle className="canopy" cx="136" cy="102" r="34" />
      <circle className="canopy" cx="100" cy="66" r="46" />
      <circle className="canopy-light" cx="84" cy="56" r="24" />
      <circle className="canopy-light" cx="136" cy="98" r="17" />
      <circle className="canopy-light" cx="58" cy="104" r="15" />
      <g transform="translate(48 -52) scale(0.72)">
        <Coneflower x={196} y={150} />
        <ButterflyWeed x={290} y={236} />
      </g>
    </g>
  );
}

/** The part of each drawing to show beside a topic's name on News & Stories: left, top, width and height. */
const TOPIC_ART: Record<string, { box: string; art: ReactNode }> = {
  "native-plants": { box: "28 18 256 188", art: <PlantsAndTrees /> },
  composting: { box: "44 4 256 202", art: GUIDE_ART.composting },
  recycling: { box: "66 24 242 182", art: GUIDE_ART.recycling },
  "energy-efficiency": { box: "28 8 292 198", art: GUIDE_ART["energy-efficiency"] },
  "electric-vehicles": { box: "14 68 282 140", art: GUIDE_ART["electric-vehicles"] },
};

/** A small drawing for a topic. Solar uses the one from Green Businesses, because it shows a battery. */
export function TopicArt({ id }: { id: string }) {
  const drawing = TOPIC_ART[id];
  if (!drawing) return <SectionArt id={id} />;
  return (
    <svg className="section-art" viewBox={drawing.box} aria-hidden="true">
      <g className="meadow">{drawing.art}</g>
    </svg>
  );
}
