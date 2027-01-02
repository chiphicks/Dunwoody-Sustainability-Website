// Animals and trees native to the Atlanta area, drawn to be recognizable:
// northern cardinal, ruby-throated hummingbird, eastern tiger swallowtail (Georgia's
// state butterfly), monarch, bumble bee, eastern box turtle, northern red oak and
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
      <path className="cardinal-light" d="M-27 -32 C-28 -12 -18 3 0 4 C-6 -8 -14 -14 -14 -30 C-18 -28 -24 -28 -27 -32 Z" />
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
      <path className="turtle-light" d="M-35 -7 C-32 -34 -15 -43 1 -43 C10 -43 18 -40 24 -34 C0 -40 -22 -28 -27 -5 Z" />
      <path
        className="turtle-rays"
        d="M-17 -22 L-26 -13 M-17 -22 L-17 -11 M-17 -22 L-10 -13 M-17 -22 L-19 -31 M2 -25 L-5 -13 M2 -25 L3 -11 M2 -25 L10 -14 M2 -25 L-4 -36 M2 -25 L9 -36 M20 -22 L16 -11 M20 -22 L28 -12 M20 -22 L22 -31"
      />
    </g>
  );
}

/** A red oak leaf: deep lobes that end in sharp points. */
function OakLeaf({ autumn, ...at }: Place & { autumn: boolean }) {
  return (
    <g transform={place(at)}>
      <path
        className={autumn ? "oak-leaf is-autumn" : "oak-leaf"}
        d="M0 0 Q9 -3 12 -9 Q6 -11 7 -15 Q14 -14 20 -21 L15 -26 Q8 -24 8 -28 Q14 -30 19 -38 L12 -40 Q6 -38 6 -42 Q9 -45 9 -51 Q4 -50 0 -58 Q-4 -50 -9 -51 Q-9 -45 -6 -42 Q-6 -38 -12 -40 L-19 -38 Q-14 -30 -8 -28 Q-8 -24 -15 -26 L-20 -21 Q-14 -14 -7 -15 Q-6 -11 -12 -9 Q-9 -3 0 0 Z"
      />
      <path className="oak-vein" d="M0 9 V-46 M0 -14 L10 -18 M0 -14 L-10 -18 M0 -26 L11 -32 M0 -26 L-11 -32" />
    </g>
  );
}

/** A round nut in the shallow, flat cap that sets red oak acorns apart. */
function Acorn(at: Place) {
  return (
    <g transform={place(at)}>
      <path className="acorn" d="M-9 0 C-10 13 -4 20 0 23 C4 20 10 13 9 0 Z" />
      <path className="acorn-cap" d="M-11 2 C-11 -6 11 -6 11 2 Q0 5 -11 2 Z M-1.2 -4 L-0.5 -12 H1.5 L1.2 -4 Z" />
    </g>
  );
}

const LEAVES = [
  [352, 226, -70], [402, 180, -35], [462, 134, -20], [516, 206, -30],
  [534, 100, 15], [572, 164, 25], [612, 82, -15], [628, 200, -5], [672, 134, 40],
  [700, 214, 65], [556, 262, -75], [664, 280, 80], [738, 160, 50], [740, 262, 100],
] as const;
const AUTUMN: readonly number[] = [2, 7, 10];

/** A broad crown on a thick trunk. The cardinal's branch is on the left. */
export function RedOak() {
  return (
    <g>
      <path
        className="canopy"
        d="M316 234 C300 196 338 166 368 166 C366 122 412 98 444 102 C458 54 512 40 544 56 C566 10 632 8 656 40 C700 26 744 58 742 98 C790 112 804 164 780 194 C808 232 784 282 740 282 C716 318 660 318 636 290 C604 292 570 290 546 280 C514 304 462 300 446 276 C412 276 384 266 368 254 C346 260 324 252 316 234 Z"
      />
      <path
        className="canopy-light"
        d="M326 226 C314 200 342 176 372 178 C370 134 414 110 448 114 C462 68 512 54 546 70 C570 26 628 22 648 54 C690 42 728 68 728 104 C700 84 668 84 648 104 C616 76 570 82 548 112 C512 98 470 114 458 150 C424 142 388 162 382 200 C360 196 336 206 326 226 Z"
      />
      <path className="trunk" d="M548 625 C572 560 572 470 574 392 C574 340 588 310 606 270 L634 276 C628 310 628 340 632 384 C634 470 638 560 668 625 Z" />
      <path className="trunk-shade" d="M632 294 C628 320 629 345 632 384 C634 470 638 560 668 625 H626 C612 540 614 440 614 392 C614 350 620 318 632 294 Z" />
      <path className="branch" d="M594 372 C562 320 510 306 454 304 C412 302 376 290 346 266" />
      <path className="branch is-thin" d="M592 350 C584 300 550 256 520 216 M612 300 C608 230 600 160 610 92 M622 300 C640 260 680 240 712 204" />
      {LEAVES.map(([x, y, turn], i) => (
        <OakLeaf key={`${x}-${y}`} x={x} y={y} turn={turn} autumn={AUTUMN.includes(i)} />
      ))}
      <Acorn x={492} y={318} scale={0.9} turn={6} />
      <Acorn x={514} y={322} scale={0.8} turn={-10} />
    </g>
  );
}

const SMALL_OAK_LEAVES = [[388, 232, -50], [470, 160, -20], [590, 110, 5], [700, 168, 35], [706, 244, 40], [630, 246, -10], [508, 262, -35]] as const;

/** A young red oak, with fewer and larger leaves so they still show at a small size. */
export function SmallOak(at: Place) {
  return (
    <g transform={place(at)}>
      <path className="trunk" d="M572 625 C588 540 590 440 586 270 H634 C630 440 634 540 652 625 Z" />
      <path className="branch" d="M604 400 C586 350 556 326 520 306 M616 380 C634 340 664 320 694 300" />
      <path
        className="canopy"
        d="M316 234 C300 196 338 166 368 166 C366 122 412 98 444 102 C458 54 512 40 544 56 C566 10 632 8 656 40 C700 26 744 58 742 98 C790 112 804 164 780 194 C808 232 784 282 740 282 C716 318 660 318 636 290 C604 292 570 290 546 280 C514 304 462 300 446 276 C412 276 384 266 368 254 C346 260 324 252 316 234 Z"
      />
      <path
        className="canopy-light"
        d="M326 226 C314 200 342 176 372 178 C370 134 414 110 448 114 C462 68 512 54 546 70 C570 26 628 22 648 54 C690 42 728 68 728 104 C700 84 668 84 648 104 C616 76 570 82 548 112 C512 98 470 114 458 150 C424 142 388 162 382 200 C360 196 336 206 326 226 Z"
      />
      {SMALL_OAK_LEAVES.map(([x, y, turn], i) => (
        <OakLeaf key={x} x={x} y={y} turn={turn} scale={1.55} autumn={i === 1 || i === 4} />
      ))}
      <Acorn x={566} y={306} scale={1.7} turn={8} />
    </g>
  );
}

/** A tall bare trunk with an open crown, for the tree line in the distance. */
export function Pine(at: Place) {
  return (
    <g transform={place(at)} className="pine-tree">
      <path d="M-3 0 L-1.5 -150 H1.5 L3 0 Z" />
      <path d="M-30 -84 C-28 -98 -12 -98 -4 -92 C6 -100 24 -100 26 -86 C14 -80 -16 -78 -30 -84 Z M-24 -110 C-24 -124 -8 -126 0 -118 C10 -128 30 -124 32 -110 C18 -104 -10 -104 -24 -110 Z M-20 -136 C-20 -156 -8 -168 2 -168 C14 -166 22 -152 20 -136 C8 -130 -8 -130 -20 -136 Z" />
      <path
        className="pine-light"
        d="M-30 -84 C-28 -98 -12 -98 -4 -92 C-14 -92 -22 -88 -26 -83 Z M-24 -110 C-24 -124 -8 -126 0 -118 C-10 -118 -16 -114 -20 -109 Z M-20 -136 C-20 -156 -8 -168 2 -168 C-6 -160 -12 -148 -12 -133 Z"
      />
    </g>
  );
}
