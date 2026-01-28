interface MatchSticksProps {
  count: number;
}

function MatchSquare({ sticks }: { sticks: number }) {
  // Each square has up to 5 matchsticks:
  // 1 = bottom, 2 = right, 3 = top, 4 = left, 5 = diagonal
  const size = 48;
  const pad = 6;
  const headR = 4;
  const sw = 3.5;
  const color = "#e6a817";
  const headColor = "#d4380d";

  const matches: { x1: number; y1: number; x2: number; y2: number; hx: number; hy: number }[] = [
    // Bottom (left to right)
    { x1: pad, y1: size - pad, x2: size - pad, y2: size - pad, hx: pad, hy: size - pad },
    // Right (bottom to top)
    { x1: size - pad, y1: size - pad, x2: size - pad, y2: pad, hx: size - pad, hy: size - pad },
    // Top (right to left)
    { x1: size - pad, y1: pad, x2: pad, y2: pad, hx: size - pad, hy: pad },
    // Left (top to bottom)
    { x1: pad, y1: pad, x2: pad, y2: size - pad, hx: pad, hy: pad },
    // Diagonal (bottom-left to top-right)
    { x1: pad + 2, y1: size - pad - 2, x2: size - pad - 2, y2: pad + 2, hx: size / 2, hy: size / 2 },
  ];

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {matches.slice(0, sticks).map((m, i) => (
        <g key={i}>
          <line
            x1={m.x1} y1={m.y1} x2={m.x2} y2={m.y2}
            stroke={color}
            strokeWidth={sw}
            strokeLinecap="round"
          />
          {/* Match head at start */}
          <circle cx={m.hx} cy={m.hy} r={headR} fill={headColor} />
        </g>
      ))}
    </svg>
  );
}

export default function MatchSticks({ count }: MatchSticksProps) {
  if (count === 0) return <div className="matchsticks-empty">—</div>;

  const fullSquares = Math.floor(count / 5);
  const remainder = count % 5;
  const squares: number[] = [];

  for (let i = 0; i < fullSquares; i++) squares.push(5);
  if (remainder > 0) squares.push(remainder);

  return (
    <div className="matchsticks matchsticks-vertical">
      {squares.map((s, i) => (
        <MatchSquare key={i} sticks={s} />
      ))}
    </div>
  );
}
