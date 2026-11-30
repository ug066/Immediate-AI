const CANDLES = [
  { o: 180, c: 150, h: 132, l: 196 },
  { o: 150, c: 165, h: 128, l: 178 },
  { o: 165, c: 120, h: 104, l: 182 },
  { o: 120, c: 140, h: 98, l: 150 },
  { o: 140, c: 100, h: 82, l: 158 },
  { o: 100, c: 88, h: 70, l: 116 },
  { o: 88, c: 112, h: 64, l: 126 },
  { o: 112, c: 92, h: 78, l: 130 },
  { o: 92, c: 74, h: 58, l: 104 },
  { o: 74, c: 94, h: 54, l: 106 },
  { o: 94, c: 64, h: 48, l: 110 },
];

export default function Candles({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 260"
      className={`w-full ${className}`}
      role="img"
      aria-label="Decorative candlestick chart"
    >
      <line
        x1="0"
        y1="232"
        x2="420"
        y2="232"
        stroke="rgba(255,255,255,0.08)"
      />
      {[60, 120, 180].map((y) => (
        <line
          key={y}
          x1="0"
          y1={y}
          x2="420"
          y2={y}
          stroke="rgba(255,255,255,0.04)"
          strokeDasharray="3 8"
        />
      ))}
      {CANDLES.map((c, i) => {
        const x = 24 + i * 36;
        const up = c.c > c.o;
        const color = up ? "#FFB806" : "#FF6B5E";
        const top = Math.min(c.o, c.c);
        const height = Math.max(Math.abs(c.c - c.o), 4);
        return (
          <g key={i}>
            <line
              x1={x + 8}
              y1={c.h}
              x2={x + 8}
              y2={c.l}
              stroke={color}
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.85"
            />
            <rect x={x} y={top} width="16" height={height} rx="2.5" fill={color} />
          </g>
        );
      })}
    </svg>
  );
}
