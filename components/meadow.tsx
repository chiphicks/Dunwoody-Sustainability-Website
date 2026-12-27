// A decorative strip of two Georgia natives: black-eyed Susans and asters.
const STEMS = [
  [40, 150, 1], [105, 95, 0], [170, 175, 0], [235, 120, 1], [300, 70, 0],
  [365, 160, 1], [430, 105, 0], [495, 185, 1], [560, 135, 0],
] as const;

function Flower({ x, y, susan }: { x: number; y: number; susan: boolean }) {
  const petals = susan ? 12 : 18;
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: petals }, (_, i) => (
        <ellipse
          key={i}
          cy={susan ? -25 : -20}
          rx={susan ? 6.5 : 3.2}
          ry={susan ? 17 : 14}
          transform={`rotate(${(360 / petals) * i})`}
          className={susan ? "susan" : "aster"}
        />
      ))}
      <circle r={susan ? 11 : 8} className={susan ? "susan-eye" : "aster-eye"} />
    </g>
  );
}

export function Meadow() {
  return (
    <svg className="meadow" viewBox="0 0 600 330" aria-hidden="true" focusable="false">
      {STEMS.map(([x, y, aster]) => (
        <g key={x}>
          <path d={`M${x} 330 Q${x + (aster ? 14 : -14)} ${(y + 330) / 2} ${x} ${y}`} className="stem" />
          <path
            d={`M${x} 285 q${aster ? 32 : -32} -8 ${aster ? 40 : -40} -40 q${aster ? -34 : 34} 4 ${aster ? -40 : 40} 40`}
            className="leaf"
          />
          <Flower x={x} y={y} susan={!aster} />
        </g>
      ))}
    </svg>
  );
}
