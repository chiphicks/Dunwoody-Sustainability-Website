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
function Coneflower({ x, y }: Point) {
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
function BrownEyedSusan({ x, y }: Point) {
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
              className="susan-petal"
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
function ButterflyWeed({ x, y }: Point) {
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
function GeorgiaAster({ x, y }: Point) {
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
            <ellipse key={i} className="aster-petal" cy="-18" rx="2.9" ry="12" transform={`rotate(${i * 20})`} />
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

export function Meadow() {
  return (
    <svg
      className="meadow"
      viewBox={`0 0 640 ${GROUND}`}
      role="img"
      aria-label="Drawing of Georgia wildflowers: purple coneflower, brown-eyed Susan, butterfly weed and Georgia aster"
    >
      <GeorgiaAster x={42} y={150} />
      <Coneflower x={132} y={92} />
      <ButterflyWeed x={205} y={238} />
      <BrownEyedSusan x={278} y={80} />
      <Coneflower x={376} y={135} />
      <GeorgiaAster x={456} y={82} />
      <ButterflyWeed x={510} y={248} />
      <Coneflower x={580} y={100} />
    </svg>
  );
}
