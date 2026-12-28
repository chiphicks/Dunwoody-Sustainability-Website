import { BoxTurtle, BumbleBee, Cardinal, Hummingbird, Monarch, Pine, RedOak, Swallowtail } from "@/components/wildlife";

// Four wildflowers native to Georgia, drawn to be recognizable:
// purple coneflower (Echinacea purpurea), brown-eyed Susan (Rudbeckia triloba),
// butterfly weed (Asclepias tuberosa) and Georgia aster (Symphyotrichum georgianum).
const GROUND = 360;

type Point = { x: number; y: number };

const range = (count: number) => Array.from({ length: count }, (_, i) => i);

function Stem({ x, y, from = x, base = GROUND }: Point & { from?: number; base?: number }) {
  return <path className="stem" d={`M${from} ${base} Q${from} ${(y + base) / 2} ${x} ${y}`} />;
}

function Leaf({ x, y, length, angle, width = 9 }: Point & { length: number; angle: number; width?: number }) {
  return (
    <path
      className="leaf"
      transform={`translate(${x} ${y}) rotate(${angle})`}
      d={`M0 0 Q${length * 0.4} ${-width} ${length} 0 Q${length * 0.4} ${width} 0 0`}
    />
  );
}

/** Drooping pink-purple petals under a tall, spiny, coppery cone. */
export function Coneflower({ x, y }: Point) {
  return (
    <g>
      <Stem x={x} y={y} />
      <Leaf x={x} y={y + 95} length={52} angle={-38} />
      <Leaf x={x} y={y + 130} length={56} angle={215} />
      <g transform={`translate(${x} ${y})`}>
        {[-78, -58, -38, -19, 0, 19, 38, 58, 78].map((angle) => (
          <path
            key={angle}
            className={Math.abs(angle) % 38 === 0 ? "cone-petal" : "cone-petal is-back"}
            transform={`translate(${angle * 0.2} 0) rotate(${-angle})`}
            d="M-4 0 Q-9 26 -4 45 L0 42 L4 45 Q9 26 4 0 Z"
          />
        ))}
        <path className="cone" d="M-23 5 Q-22 -25 0 -27 Q22 -25 23 5 Q0 13 -23 5 Z" />
        {range(4).flatMap((row) =>
          range(6 - row).map((i) => (
            <circle key={`${row}-${i}`} className="cone-tip" r="1.9" cx={(i - (5 - row) / 2) * 7} cy={1 - row * 7} />
          )),
        )}
      </g>
    </g>
  );
}

/** Many small flowers on one branching plant, each with eight short, broad petals. */
export function BrownEyedSusan({ x, y }: Point) {
  const flowers = [
    { x, y },
    { x: x - 36, y: y + 38 },
    { x: x + 37, y: y + 31 },
    { x: x - 15, y: y + 82 },
    { x: x + 26, y: y + 88 },
  ];
  return (
    <g>
      {flowers.map((flower) => (
        <Stem key={flower.x} {...flower} from={x} base={flower.y === y ? GROUND : flower.y + 72} />
      ))}
      <Leaf x={x} y={y + 165} length={40} angle={-30} />
      <Leaf x={x} y={y + 180} length={40} angle={208} />
      {flowers.map((flower) => (
        <g key={flower.x} transform={`translate(${flower.x} ${flower.y})`}>
          {range(8).map((i) => (
            <path
              key={i}
              className={i % 2 ? "susan-petal is-back" : "susan-petal"}
              transform={`rotate(${i * 45})`}
              d="M-3 -5 Q-9 -15 -5 -21 Q0 -25 5 -21 Q9 -15 3 -5 Z"
            />
          ))}
          <circle className="susan-eye" r="7.5" />
        </g>
      ))}
    </g>
  );
}

/** Low, with narrow leaves and flat-topped clusters of tiny orange flowers. */
export function ButterflyWeed({ x, y }: Point) {
  const heads = [
    { x: x - 30, y: y + 14 },
    { x, y },
    { x: x + 31, y: y + 12 },
  ];
  return (
    <g>
      {heads.map((head) => (
        <Stem key={head.x} {...head} from={x} />
      ))}
      {range(5).map((i) => (
        <g key={i}>
          <Leaf x={x} y={y + 48 + i * 15} length={34} angle={-32} width={5} />
          <Leaf x={x} y={y + 54 + i * 15} length={34} angle={212} width={5} />
        </g>
      ))}
      {heads.map((head) =>
        range(11).map((i) => {
          const row = i < 6 ? 0 : 1;
          const left = row === 0 ? (i - 2.5) * 8 : (i - 8) * 8;
          return (
            <g key={`${head.x}-${i}`} transform={`translate(${head.x + left} ${head.y - row * 8 + Math.abs(left) * 0.14})`}>
              {range(5).map((petal) => (
                <ellipse key={petal} className="weed-petal" cy="-3.4" rx="1.9" ry="3.2" transform={`rotate(${petal * 72})`} />
              ))}
              <circle className="weed-center" r="1.7" />
            </g>
          );
        }),
      )}
    </g>
  );
}

/** Narrow blue-violet petals around a pale center. */
export function GeorgiaAster({ x, y }: Point) {
  const flowers = [
    { x, y },
    { x: x + 34, y: y + 46 },
  ];
  return (
    <g>
      {flowers.map((flower) => (
        <Stem key={flower.x} {...flower} from={x} base={flower.y === y ? GROUND : y + 130} />
      ))}
      {range(4).map((i) => (
        <Leaf key={i} x={x} y={y + 70 + i * 26} length={24} angle={i % 2 ? -35 : 215} width={5} />
      ))}
      {flowers.map((flower) => (
        <g key={flower.x} transform={`translate(${flower.x} ${flower.y})`}>
          {range(18).map((i) => (
            <ellipse key={i} className={i % 2 ? "aster-petal is-back" : "aster-petal"} cy="-18" rx="2.9" ry="12" transform={`rotate(${i * 20})`} />
          ))}
          <circle className="aster-center" r="7.5" />
          {range(6).map((i) => (
            <circle key={i} className="aster-dot" r="1.3" cy="-4" transform={`rotate(${i * 60})`} />
          ))}
        </g>
      ))}
    </g>
  );
}

/** A shaded disc with short rounded rays. */
export function Sun({ x, y }: Point) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {range(14).map((i) => (
        <rect
          key={i}
          className={i % 2 ? "sun-shade" : "sun-light"}
          transform={`rotate(${(i * 360) / 14})`}
          x="-5"
          y={i % 2 ? -84 : -92}
          width="10"
          height={i % 2 ? 18 : 26}
          rx="5"
        />
      ))}
      <circle className="sun-light" r="54" />
      <path className="sun-shade" d="M38 -38 A54 54 0 1 1 -38 38 A62 62 0 0 0 38 -38 Z" />
    </g>
  );
}

const PINES = [
  [-300, 0.7], [-255, 0.55], [-96, 0.72], [-50, 0.95], [6, 0.7], [60, 0.85],
  [330, 0.6], [372, 0.78], [690, 0.8], [745, 0.65],
] as const;

/**
 * The Home page scene. The hills run far past both sides of the drawing, so they
 * fill the full width of the page behind the text.
 */
export function Meadow() {
  return (
    <svg
      className="meadow"
      viewBox="0 0 640 600"
      role="img"
      aria-label="Drawing of a sunny Georgia meadow. A cardinal sits in a red oak while a hummingbird, two butterflies and a bumble bee visit purple coneflowers, brown-eyed Susans, butterfly weed and Georgia asters. A box turtle walks below, with pines on the hills behind."
    >
      <Sun x={196} y={72} />
      {PINES.map(([x, scale]) => (
        <Pine key={x} x={x} y={490} scale={scale} />
      ))}
      <path className="hill-far" d="M-1600 500 C-1200 440 -900 520 -560 486 C-300 460 -120 500 80 466 C260 436 420 480 620 456 C900 430 1300 490 2200 460 V620 H-1600 Z" />
      <path className="hill-mid" d="M-1600 540 C-1000 510 -500 560 -160 536 C80 520 240 500 420 516 C640 530 1000 490 2200 520 V620 H-1600 Z" />
      <RedOak />
      <Cardinal x={424} y={294} scale={0.95} />
      <g transform="translate(4 331) scale(0.72)">
        <GeorgiaAster x={52} y={140} />
        <Coneflower x={150} y={82} />
        <ButterflyWeed x={236} y={238} />
        <BrownEyedSusan x={330} y={96} />
        <Coneflower x={446} y={132} />
        <ButterflyWeed x={534} y={262} />
        <GeorgiaAster x={606} y={130} />
      </g>
      <path className="hill-near" d="M-1600 586 C-900 566 -400 594 0 576 C200 568 420 584 640 572 C1000 560 1500 584 2200 570 V620 H-1600 Z" />
      <Hummingbird x={176} y={344} scale={0.95} />
      <Swallowtail x={330} y={318} scale={0.8} turn={28} />
      <Monarch x={166} y={482} scale={0.62} turn={-24} />
      <BumbleBee x={378} y={392} scale={0.8} turn={-12} />
      <BoxTurtle x={520} y={590} scale={0.95} />
    </svg>
  );
}

/** A row of the same wildflowers for the pale band at the top of a page. */
export function WildflowerBand() {
  return (
    <svg
      className="meadow wildflower-band"
      viewBox="0 66 640 300"
      role="img"
      aria-label="Drawing of native Georgia wildflowers: Georgia asters, purple coneflowers, butterfly weed and brown-eyed Susans."
    >
      <path className="band-hill" d="M-1600 344 C-1000 318 -500 350 0 336 C220 328 420 346 640 334 C1000 320 1500 346 2200 332 V400 H-1600 Z" />
      <GeorgiaAster x={44} y={146} />
      <Coneflower x={138} y={104} />
      <ButterflyWeed x={228} y={238} />
      <BrownEyedSusan x={318} y={112} />
      <Coneflower x={436} y={134} />
      <ButterflyWeed x={518} y={244} />
      <GeorgiaAster x={582} y={140} />
      <path className="band-hill-near" d="M-1600 356 C-900 342 -400 360 0 350 C200 344 420 358 640 348 C1000 338 1500 356 2200 346 V400 H-1600 Z" />
    </svg>
  );
}
