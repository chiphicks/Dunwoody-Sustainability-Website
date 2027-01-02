import type { ReactNode } from "react";

/** The green box beside the list of what goes in the recycling cart, with a drawing of the blue rollaway cart. */
export function CartTip({ children }: { children?: ReactNode }) {
  return (
    <div className="cart-tip">
      <svg viewBox="0 0 170 196" role="img" aria-label="Drawing of a blue rollaway recycling cart with two wheels and a hinged lid">
        <ellipse className="cart-ground" cx="86" cy="186" rx="76" ry="8" />
        <path className="rollaway-handle" d="M122 36 H150 V50" />
        <circle className="rollaway-tire" cx="134" cy="168" r="20" />
        <circle className="rollaway-hub" cx="134" cy="168" r="8" />
        <path className="rollaway-side" d="M108 48 H148 L134 172 H104 Z" />
        <path className="rollaway" d="M22 48 H116 L108 178 A7 7 0 0 1 101 184 H41 A7 7 0 0 1 34 178 Z" />
        <path className="rollaway-side" d="M14 42 H152 V50 A4 4 0 0 1 148 54 H18 A4 4 0 0 1 14 50 Z" />
        <path className="rollaway-lid" d="M14 42 C16 26 30 18 48 16 L126 14 C142 14 152 26 152 42 Z" />
        <path className="rollaway-shine" d="M34 32 C40 27 48 25 58 24.5 L98 23" />
        <g transform="translate(70 118) scale(1.2)">
          {[0, 120, 240].map((turn) => (
            <g key={turn} transform={`rotate(${turn})`}>
              <path className="recycle-line" d="M-9.5 -16.5 A19 19 0 0 1 16.5 -9.5" />
              <path className="cal-page" d="M21.5 -0.8 L24 -13.8 L8.6 -5 Z" />
            </g>
          ))}
        </g>
      </svg>
      <div>{children}</div>
    </div>
  );
}
