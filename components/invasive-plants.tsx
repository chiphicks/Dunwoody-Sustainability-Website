type Place = { x: number; y: number; turn: number; scale?: number };

const place = ({ x, y, turn, scale = 1 }: Place) => `translate(${x} ${y}) rotate(${turn}) scale(${scale})`;

/** An English ivy leaf: five pointed lobes with pale veins. */
function IvyLeaf(at: Place) {
  return (
    <g transform={place(at)}>
      <path
        className="ivy-leaf"
        d="M0 0 C-8 6 -20 5 -27 -4 C-21 -8 -20 -12 -22 -16 C-28 -20 -36 -28 -39 -36 C-28 -33 -18 -33 -12 -35 C-9 -45 -5 -55 0 -64 C5 -55 9 -45 12 -35 C18 -33 28 -33 39 -36 C36 -28 28 -20 22 -16 C20 -12 21 -8 27 -4 C20 5 8 6 0 0 Z"
      />
      <path className="ivy-vein" d="M0 8 V-54 M0 0 L-30 -30 M0 0 L30 -30 M0 0 L-19 -3 M0 0 L19 -3" />
    </g>
  );
}

const IVY: Place[] = [
  { x: 52, y: 182, turn: -62, scale: 0.62 },
  { x: 104, y: 172, turn: 58, scale: 0.66 },
  { x: 62, y: 138, turn: -48, scale: 0.66 },
  { x: 106, y: 124, turn: 64, scale: 0.6 },
  { x: 72, y: 96, turn: -58, scale: 0.6 },
  { x: 98, y: 80, turn: 46, scale: 0.58 },
  { x: 80, y: 52, turn: -24, scale: 0.56 },
];

/** Three narrow, pointed leaflets on a stalk. */
function NandinaLeaves(at: Place & { red?: boolean }) {
  return (
    <g transform={place(at)} className={at.red ? "nandina-leaf is-red" : "nandina-leaf"}>
      <path d="M0 0 C-9 -12 -8 -30 0 -44 C8 -30 9 -12 0 0 Z" />
      <path d="M0 0 C-15 -3 -28 -14 -34 -29 C-19 -27 -5 -15 0 0 Z" />
      <path d="M0 0 C15 -3 28 -14 34 -29 C19 -27 5 -15 0 0 Z" />
    </g>
  );
}

const LEAVES: (Place & { red?: boolean })[] = [
  { x: 34, y: 116, turn: -66 },
  { x: 42, y: 78, turn: -42, scale: 0.95 },
  { x: 70, y: 48, turn: -10 },
  { x: 104, y: 56, turn: 34, scale: 0.95, red: true },
  { x: 46, y: 150, turn: -84, scale: 0.85, red: true },
  { x: 124, y: 84, turn: 70, scale: 0.9 },
];

const BERRIES = [
  [104, 98], [92, 106], [116, 108], [104, 112], [84, 118], [96, 121], [111, 122], [124, 121], [90, 133],
  [104, 134], [118, 134], [97, 146], [111, 146], [104, 157],
];

/** Two invasive plants that are common in Dunwoody, drawn for recognizing them. */
export function InvasivePlants() {
  return (
    <div className="invasive-plants">
      <figure>
        <svg viewBox="0 0 160 200" role="img" aria-label="Drawing of English ivy climbing a tree trunk. Its dark green leaves have pointed lobes and pale veins.">
          <path className="trunk" d="M52 200 C60 130 60 70 56 0 H108 C104 70 104 130 114 200 Z" />
          <path className="trunk-shade" d="M92 0 H108 C104 70 104 130 114 200 H98 C92 130 90 70 92 0 Z" />
          <path className="ivy-stem" d="M78 200 C96 176 64 156 82 130 C98 108 72 92 86 66 C90 58 84 50 82 40" />
          {IVY.map((leaf) => (
            <IvyLeaf key={leaf.y} {...leaf} />
          ))}
        </svg>
        <figcaption>English ivy</figcaption>
      </figure>
      <figure>
        <svg viewBox="-10 -25 180 225" role="img" aria-label="Drawing of nandina, an upright shrub with narrow pointed leaves and a hanging cluster of bright red berries.">
          <path className="nandina-cane" d="M72 200 C70 150 70 100 74 50 M80 200 C80 150 84 104 104 60 M66 200 C64 170 52 130 38 84" />
          <path className="nandina-stalk" d="M72 128 L34 116 M70 156 L46 150 M90 96 L124 84 M84 92 C94 84 104 88 104 102 V156 M104 108 L88 120 M104 108 L122 120 M104 124 L92 134 M104 124 L117 134" />
          {LEAVES.map((leaf) => (
            <NandinaLeaves key={`${leaf.x}-${leaf.y}`} {...leaf} />
          ))}
          {BERRIES.map(([x, y]) => (
            <g key={`${x}-${y}`}>
              <circle className="nandina-berry" cx={x} cy={y} r="7.5" />
              <circle className="nandina-shine" cx={x - 2.5} cy={y - 2.5} r="1.9" />
            </g>
          ))}
        </svg>
        <figcaption>Nandina</figcaption>
      </figure>
    </div>
  );
}
