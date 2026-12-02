"use client";

import { useEffect, useId, useRef } from "react";

const GRID_LINES = [
  { y: 100, label: "98.4K" },
  { y: 190, label: "97.8K" },
  { y: 280, label: "97.2K" },
  { y: 370, label: "96.6K" },
];

const TIME_LABELS = [
  { x: 40, label: "09:00" },
  { x: 340, label: "11:00" },
  { x: 640, label: "13:00" },
  { x: 940, label: "15:00" },
  { x: 1140, label: "17:00" },
];

const DOT_X = [140, 320, 580, 860, 1150];

const LINE_PATH =
  "M 40 370 C 140 358, 220 320, 320 300 S 480 338, 580 300 S 760 182, 860 160 S 1080 108, 1150 90";

const AREA_PATH = `${LINE_PATH} L 1150 460 L 40 460 Z`;

export default function ChartLine({ className = "" }: { className?: string }) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9]/g, "");
  const pathRef = useRef<SVGPathElement>(null);
  const areaRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    const area = areaRef.current;
    const dot = dotRef.current;
    if (!path || !area || !dot) return;

    const len = path.getTotalLength();
    path.style.strokeDasharray = `${len}`;
    path.style.strokeDashoffset = `${len}`;
    area.style.opacity = "0";
    dot.style.opacity = "0";

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            path.style.transition =
              "stroke-dashoffset 2.6s cubic-bezier(0.4,0,0.2,1) 0.3s";
            path.style.strokeDashoffset = "0";
            area.style.transition = "opacity 1.2s ease 1.4s";
            area.style.opacity = "1";
            dot.style.transition = "opacity 0.5s ease 2.6s";
            dot.style.opacity = "1";
            io.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );
    io.observe(path);
    return () => io.disconnect();
  }, []);

  return (
    <svg
      viewBox="0 0 1200 520"
      className={`w-full ${className}`}
      role="img"
      aria-label="Trading chart showing a rising market with data labels"
    >
      <defs>
        <linearGradient id={`cl-stroke-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#a8760a" />
          <stop offset="1" stopColor="#d97706" />
        </linearGradient>
        <linearGradient id={`cl-fill-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a8760a" stopOpacity="0.16" />
          <stop offset="1" stopColor="#a8760a" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* horizontal grid with price labels */}
      {GRID_LINES.map((g) => (
        <g key={g.y}>
          <line
            x1="40"
            y1={g.y}
            x2="1150"
            y2={g.y}
            stroke="rgba(16,17,19,0.07)"
            strokeDasharray="4 10"
          />
          <text
            x="1162"
            y={g.y + 4}
            fontSize="13"
            fill="#5c5d57"
            textAnchor="end"
          >
            {g.label}
          </text>
        </g>
      ))}

      {/* vertical grid with time labels */}
      {TIME_LABELS.map((t) => (
        <g key={t.x}>
          <line
            x1={t.x}
            y1="70"
            x2={t.x}
            y2="440"
            stroke="rgba(16,17,19,0.05)"
            strokeDasharray="4 10"
          />
          <text
            x={t.x}
            y="470"
            fontSize="13"
            fill="#5c5d57"
            textAnchor="middle"
          >
            {t.label}
          </text>
        </g>
      ))}

      {/* entry level */}
      <line
        x1="40"
        y1="300"
        x2="640"
        y2="300"
        stroke="#a8760a"
        strokeWidth="1.5"
        strokeDasharray="6 6"
        opacity="0.7"
      />
      <text x="48" y="292" fontSize="12" fill="#a8760a" fontWeight="600">
        Entry 97,100
      </text>

      {/* area fill */}
      <path ref={areaRef} d={AREA_PATH} fill={`url(#cl-fill-${uid})`} />

      {/* animated main line */}
      <path
        ref={pathRef}
        d={LINE_PATH}
        fill="none"
        stroke={`url(#cl-stroke-${uid})`}
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* data point dots */}
      {DOT_X.map((x, i) => {
        const ys = [370, 358, 320, 300, 300, 160, 90];
        const y = i === 0 ? 370 : i === 1 ? 316 : i === 2 ? 300 : i === 3 ? 160 : 90;
        return (
          <circle key={x} cx={x} cy={y} r="4.5" fill="#a8760a" opacity="0.9" />
        );
      })}

      {/* breakout callout */}
      <g>
        <line
          x1="860"
          y1="160"
          x2="860"
          y2="104"
          stroke="#a8760a"
          strokeWidth="1.5"
        />
        <rect
          x="775"
          y="52"
          width="178"
          height="52"
          rx="10"
          fill="#14151a"
        />
        <text
          x="864"
          y="73"
          fontSize="13"
          fill="#ffffff"
          textAnchor="middle"
          fontWeight="600"
        >
          Breakout detected
        </text>
        <text
          x="864"
          y="93"
          fontSize="13"
          fill="#ffb806"
          textAnchor="middle"
          fontWeight="600"
        >
          +2.4% momentum
        </text>
      </g>

      {/* pulse end dot */}
      <circle
        ref={dotRef}
        cx="1150"
        cy="90"
        r="7"
        fill="#d97706"
        className="pulse-dot"
      />
    </svg>
  );
}
