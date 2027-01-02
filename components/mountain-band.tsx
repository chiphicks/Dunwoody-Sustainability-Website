import { Sun } from "@/components/meadow";

/** A great horned owl facing us: ear tufts, yellow eyes, white bib and barred chest. Its feet are at 0, 0. */
function GreatHornedOwl({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path className="owl-wing" d="M-14 -8 L-9 22 H9 L14 -8 Z" />
      <path className="owl" d="M-27 -48 C-31 -20 -20 2 0 2 C20 2 31 -20 27 -48 C27 -70 -27 -70 -27 -48 Z" />
      <path className="owl-chest" d="M-17 -42 C-19 -18 -12 -2 0 -2 C12 -2 19 -18 17 -42 Z" />
      <path className="owl-bars" d="M-13 -29 Q-6.5 -25 0 -29 Q6.5 -25 13 -29 M-13 -20 Q-6.5 -16 0 -20 Q6.5 -16 13 -20 M-10 -11 Q-5 -7 0 -11 Q5 -7 10 -11" />
      <path className="owl-wing" d="M-27 -50 C-37 -30 -32 -8 -18 0 C-17 -18 -19 -36 -27 -50 Z" />
      <path className="owl-wing" d="M27 -50 C37 -30 32 -8 18 0 C17 -18 19 -36 27 -50 Z" />
      <path className="owl" d="M-26 -88 C-23 -80 -18 -76 -10 -76 H10 C18 -76 23 -80 26 -88 C31 -74 30 -60 25 -52 C15 -40 -15 -40 -25 -52 C-30 -60 -31 -74 -26 -88 Z" />
      <path className="owl-wing" d="M-26 -88 C-23 -80 -16 -75 -7 -73 L0 -62 L7 -73 C16 -75 23 -80 26 -88 C24 -76 14 -69 4 -67 L0 -58 L-4 -67 C-14 -69 -24 -76 -26 -88 Z" />
      <circle className="owl-face" cx="-11" cy="-59" r="10.5" />
      <circle className="owl-face" cx="11" cy="-59" r="10.5" />
      <path className="owl-bib" d="M-12 -46 Q0 -50 12 -46 Q7 -37 0 -37 Q-7 -37 -12 -46 Z" />
      <circle className="sun-light" cx="-10.5" cy="-60" r="6.5" />
      <circle className="sun-light" cx="10.5" cy="-60" r="6.5" />
      <circle className="ink" cx="-10" cy="-60" r="3.3" />
      <circle className="ink" cx="10" cy="-60" r="3.3" />
      <path className="ink" d="M-3.5 -57 H3.5 L0 -47 Z" />
      <path className="owl-feet" d="M-12 0 V5 M-7 0 V5 M7 0 V5 M12 0 V5" />
    </g>
  );
}

/** Someone hiking uphill to the right with a backpack and a trekking pole. The boots are at about y = 0. */
function Hiker({ x, y }: { x: number; y: number }) {
  return (
    <g className="hiker" transform={`translate(${x} ${y})`}>
      <path className="hiker-back-arm" d="M4 -78 L20 -64 L34 -70" />
      <path className="hiker-back-leg" d="M-3 -46 L-9 -24 L-25 -6" />
      <path className="hiker-boot" d="M-26 -3 L-17 -1" />
      <path className="hiker-leg" d="M-1 -46 L17 -31 L16 -10" />
      <path className="hiker-boot" d="M16 -7 L25 -7" />
      <rect className="hiker-pack" x="-31" y="-89" width="23" height="39" rx="8" transform="rotate(8 -20 -70)" />
      <path className="hiker-roll" d="M-29 -93 L-11 -90" />
      <path className="hiker-shirt" d="M-2 -50 L3 -78" />
      <circle className="hiker-skin" cx="8" cy="-103" r="11.5" />
      <path className="hiker-hair" d="M-4 -110 C-9 -101 -9 -90 -12 -80 C-7 -74 4 -74 9 -79 C6 -86 8 -92 7 -98 C6 -103 8 -106 11 -110 Z" />
      <path className="hiker-smile" d="M11.5 -97 Q14.5 -94.5 17 -97.5" />
      <circle className="ink" cx="14" cy="-104" r="1.5" />
      <path className="hiker-hat" d="M-4 -107 C-5 -122 18 -124 20 -110 Z" />
      <path className="hiker-brim" d="M-9 -106 L27 -110" />
      <path className="hiker-pole" d="M32 -74 L43 -5" />
      <path className="hiker-arm" d="M2 -78 L14 -60 L31 -66" />
      <circle className="hiker-skin" cx="33" cy="-67" r="4.5" />
    </g>
  );
}

/** The drawing at the top of About Anne: a hike in the north Georgia mountains. */
export function MountainBand() {
  return (
    <svg
      className="meadow wildflower-band"
      viewBox="0 0 640 300"
      role="img"
      aria-label="Drawing of a hiker with a backpack walking a trail in the north Georgia mountains. The sun rises behind the ridges, and a great horned owl sits in a tree."
    >
      <g transform="translate(330 108) scale(0.78)">
        <Sun x={0} y={0} />
      </g>
      <path className="ridge-far" d="M-100 292 C20 262 66 152 134 122 C176 104 206 120 240 144 C276 168 306 160 340 140 C384 112 420 84 462 88 C516 94 560 150 640 176 C800 214 1200 220 2200 214 H6000 V320 H-100 Z" />
      <path className="ridge-mid" d="M-90 282 C10 262 50 206 98 192 C150 176 190 206 246 204 C312 200 346 158 402 164 C462 170 520 212 640 208 C900 206 1400 236 2200 230 H6000 V320 H-90 Z" />
      <path className="band-hill" d="M-6000 278 H-1600 C-1000 258 -500 284 -60 274 C60 270 150 240 260 236 C380 232 500 236 640 246 C1000 258 1500 268 2200 256 H6000 V340 H-6000 Z" />
      <path className="trail" d="M120 300 C150 274 210 262 270 254 C330 247 350 243 372 235 C364 246 340 256 300 264 C250 274 220 284 208 300 Z" />
      <path className="trunk" d="M560 262 C568 210 566 130 562 60 H586 C584 130 586 210 600 262 Z" />
      <path className="branch" d="M570 176 C540 166 505 172 462 164 M574 118 C594 104 604 98 616 84" />
      <path className="branch is-thin" d="M484 167 C472 158 464 152 456 142" />
      <circle className="canopy" cx="574" cy="34" r="44" />
      <circle className="canopy" cx="530" cy="50" r="30" />
      <circle className="canopy" cx="620" cy="60" r="32" />
      <circle className="canopy-light" cx="560" cy="22" r="26" />
      <circle className="canopy-light" cx="612" cy="50" r="17" />
      <circle className="canopy-light" cx="524" cy="44" r="15" />
      <circle className="canopy" cx="454" cy="140" r="13" />
      <circle className="canopy-light" cx="450" cy="136" r="7" />
      <GreatHornedOwl x={510} y={164} />
      <Hiker x={236} y={257} />
      <path className="band-hill-near" d="M-6000 290 H-1600 C-900 276 -400 294 0 286 C200 282 420 292 640 282 C1000 272 1500 290 2200 280 H6000 V340 H-6000 Z" />
    </svg>
  );
}
