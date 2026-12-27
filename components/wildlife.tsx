// Animals and trees native to the Atlanta area, drawn to be recognizable:
// northern cardinal, ruby-throated hummingbird, eastern tiger swallowtail (Georgia's
// state butterfly), monarch, bumble bee, eastern box turtle, flowering dogwood and
// loblolly pine.
type Place = { x: number; y: number; scale?: number; turn?: number };

const place = ({ x, y, scale = 1, turn = 0 }: Place) => `translate(${x} ${y}) rotate(${turn}) scale(${scale})`;

/** Red, with a pointed crest, black face and thick orange beak. Stands on (x, y). */
export function Cardinal(at: Place) {
  return (
    <g transform={place(at)}>
      <path className="twig-foot" d="M-6 2 V9 M2 3 V9" />
      <path
        className="cardinal"
        d="M-31 -46 C-31 -54 -26 -60 -20 -63 L-7 -84 C-5 -70 -3 -60 3 -50 C18 -40 24 -22 19 -6 C23 8 30 24 37 46 L25 50 C18 32 10 16 1 5 C-18 4 -29 -10 -27 -30 C-30 -35 -31 -40 -31 -46 Z"
      />
      <path className="cardinal-wing" d="M3 -40 C19 -32 25 -12 22 14 C8 4 -10 -12 3 -40 Z" />
      <path className="cardinal-mask" d="M-31 -52 C-23 -57 -17 -49 -20 -42 C-22 -35 -26 -32 -29 -35 Z" />
      <path className="cardinal-beak" d="M-29 -53 L-44 -44 L-28 -38 Q-25 -46 -29 -53 Z" />
      <circle className="ink" cx="-18" cy="-54" r="2.6" />
    </g>
  );
}

/** Green back, pale belly, ruby throat and a long thin bill, hovering. */
export function Hummingbird(at: Place) {
  return (
    <g transform={place(at)}>
      <path className="hummer-wing is-back" d="M10 2 C2 -22 4 -42 14 -56 C24 -38 26 -18 20 4 Z" />
      <path className="hummer-bill" d="M-8 0 L-38 5" />
      <path className="hummer-belly" d="M-6 5 C-2 20 10 32 28 38 L22 14 L4 0 Z" />
      <path className="hummer-back" d="M-9 -2 C-8 -11 4 -13 10 -6 C22 2 28 16 32 28 L48 48 L34 46 L26 36 C20 24 10 10 -2 5 Z" />
      <path className="hummer-throat" d="M-9 0 C-4 4 2 6 6 5 C6 13 0 16 -4 12 C-7 9 -9 5 -9 0 Z" />
      <circle className="ink" cx="-3" cy="-4" r="1.9" />
      <path className="hummer-wing" d="M12 4 C20 -20 38 -36 60 -42 C56 -20 42 0 22 14 Z" />
    </g>
  );
}

/** Both halves of a butterfly, from one side drawn on the right. */
function Wings({ children }: { children: React.ReactNode }) {
  return (
    <>
      <g>{children}</g>
      <g transform="scale(-1 1)">{children}</g>
    </>
  );
}

/** Yellow with black tiger stripes and a tail on each hind wing. */
export function Swallowtail(at: Place) {
  return (
    <g transform={place(at)}>
      <Wings>
        <path className="swallowtail" d="M1 2 C18 -2 34 6 32 20 C30 28 24 28 23 34 L24 46 L19 46 L17 34 C10 32 3 24 1 14 Z" />
        <path className="swallowtail-edge" d="M32 16 C31 27 24 28 23 34 L24 46 L19 46 L17 34 L12 31 C20 28 27 24 32 16 Z" />
        <path className="swallowtail" d="M1 -6 C12 -28 34 -42 50 -38 C50 -20 32 2 2 6 Z" />
        <path className="swallowtail-edge" d="M50 -38 C50 -24 38 -6 18 2 C32 -10 41 -22 43 -38 Z" />
        <path className="swallowtail-stripe" d="M14 -23 L17 -12 M23 -31 L26 -17 M32 -36 L34 -25" />
      </Wings>
      <path className="ink-line" d="M0 -12 V16 M-1 -11 L-7 -24 M1 -11 L7 -24" />
    </g>
  );
}

/** Orange with black veins and white-dotted black edges. */
export function Monarch(at: Place) {
  return (
    <g transform={place(at)}>
      <Wings>
        <path className="monarch" d="M1 0 C16 -2 28 8 24 20 C18 30 6 24 1 12 Z" />
        <path className="monarch" d="M1 -5 C10 -24 28 -32 40 -28 C40 -12 26 2 2 5 Z" />
        <path className="monarch-vein" d="M2 -2 L30 -22 M2 0 L31 -10 M2 5 L20 14 M2 8 L13 21" />
        <path className="dots" d="M38 -23 h0 M35 -14 h0 M29 -6 h0 M25 10 h0 M22 19 h0 M14 24 h0" />
      </Wings>
      <path className="ink-line" d="M0 -9 V13 M-1 -8 L-6 -18 M1 -8 L6 -18" />
    </g>
  );
}

export function BumbleBee(at: Place) {
  return (
    <g transform={place(at)}>
      <ellipse className="bee-wing" cx="4" cy="-14" rx="6" ry="11" transform="rotate(24 4 -14)" />
      <ellipse className="bee-wing" cx="-4" cy="-13" rx="5" ry="10" transform="rotate(-14 -4 -13)" />
      <ellipse className="ink" rx="16" ry="10.5" />
      <path className="bee-fuzz" d="M-10 -8 Q0 -12 3 -10 Q7 0 3 10 Q-3 11 -10 8 Q-5 0 -10 -8 Z" />
      <circle className="ink" cx="-15" cy="1" r="6" />
    </g>
  );
}

/** A high domed shell with yellow rays. Stands on (x, y). */
export function BoxTurtle(at: Place) {
  return (
    <g transform={place(at)}>
      <path className="turtle-skin" d="M-24 -10 L-28 1 H-17 L-13 -9 Z M14 -9 L17 1 H28 L25 -11 Z M32 -10 L42 -5 L31 -4 Z" />
      <path className="turtle-skin" d="M-28 -12 C-36 -14 -38 -22 -46 -24 C-54 -26 -59 -20 -57 -15 C-55 -10 -48 -10 -44 -9 C-38 -6 -32 -5 -27 -6 Z" />
      <circle className="ink" cx="-50" cy="-18" r="1.8" />
      <path className="turtle-shell" d="M-35 -7 C-32 -34 -15 -43 1 -43 C19 -43 34 -30 36 -7 Q0 0 -35 -7 Z" />
      <path
        className="turtle-rays"
        d="M-17 -22 L-26 -13 M-17 -22 L-17 -11 M-17 -22 L-10 -13 M-17 -22 L-19 -31 M2 -25 L-5 -13 M2 -25 L3 -11 M2 -25 L10 -14 M2 -25 L-4 -36 M2 -25 L9 -36 M20 -22 L16 -11 M20 -22 L28 -12 M20 -22 L22 -31"
      />
    </g>
  );
}

/** Four notched white bracts around a small green center. */
function DogwoodBloom({ x, y, scale = 1, turn = 0 }: Place) {
  return (
    <g transform={place({ x, y, scale, turn })}>
      {[0, 90, 180, 270].map((angle) => (
        <path key={angle} className="bract" transform={`rotate(${angle})`} d="M0 0 C-13 -8 -12 -22 -4 -25 L0 -21 L4 -25 C12 -22 13 -8 0 0 Z" />
      ))}
      <circle className="bloom-center" r="4.5" />
    </g>
  );
}

const BLOOMS = [
  [352, 208, 0.8, 10], [398, 168, 0.95, 40], [452, 128, 0.85, 20], [506, 176, 1, 0],
  [524, 92, 0.9, 35], [586, 134, 0.8, 15], [602, 62, 0.95, 50], [566, 232, 0.9, 25], [636, 190, 1, 5],
  [672, 108, 0.85, 30], [664, 268, 0.8, 45], [716, 172, 0.95, 20], [742, 246, 0.8, 0], [470, 262, 0.75, 35],
] as const;

/** Wide, layered branches covered in white flowers. The cardinal's branch is on the left. */
export function Dogwood() {
  return (
    <g>
      <path
        className="canopy"
        d="M322 226 C316 192 352 176 372 172 C376 134 418 118 442 108 C462 68 506 60 530 66 C556 26 616 24 640 48 C684 44 716 76 718 110 C764 128 776 168 760 196 C786 228 762 268 726 266 C706 298 656 300 634 278 C600 270 566 262 540 262 C512 288 462 292 446 268 C416 256 390 244 372 240 C350 246 328 242 322 226 Z"
      />
      <path className="trunk" d="M572 625 C584 540 580 450 586 372 C588 330 604 300 620 262 L632 268 C622 306 616 340 614 380 C612 460 614 545 634 625 Z" />
      <path className="branch" d="M598 366 C566 318 510 306 454 304 C412 302 376 290 346 266" />
      <path className="branch is-thin" d="M598 340 C590 280 540 236 510 180 M452 304 C430 280 416 250 400 172 M612 310 C606 240 590 170 602 70 M622 290 C650 240 690 220 716 176 M518 310 C500 290 480 276 470 262" />
      {BLOOMS.map(([x, y, scale, turn]) => (
        <DogwoodBloom key={`${x}-${y}`} x={x} y={y} scale={scale} turn={turn} />
      ))}
    </g>
  );
}

/** A tall bare trunk with an open crown, for the tree line in the distance. */
export function Pine(at: Place) {
  return (
    <g transform={place(at)} className="pine-tree">
      <path d="M-3 0 L-1.5 -150 H1.5 L3 0 Z" />
      <path d="M-30 -84 C-28 -98 -12 -98 -4 -92 C6 -100 24 -100 26 -86 C14 -80 -16 -78 -30 -84 Z M-24 -110 C-24 -124 -8 -126 0 -118 C10 -128 30 -124 32 -110 C18 -104 -10 -104 -24 -110 Z M-20 -136 C-20 -156 -8 -168 2 -168 C14 -166 22 -152 20 -136 C8 -130 -8 -130 -20 -136 Z" />
    </g>
  );
}
