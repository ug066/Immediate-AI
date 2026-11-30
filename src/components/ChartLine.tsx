"use client";

import { useEffect, useId, useRef } from "react";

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
      viewBox="0 0 1200 340"
      className={`w-full ${className}`}
      role="img"
      aria-label="Animated market analysis line chart"
    >
      <defs>
        <linearGradient id={`cl-stroke-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffd97a" />
          <stop offset="1" stopColor="#FFB806" />
        </linearGradient>
        <linearGradient id={`cl-fill-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFB806" stopOpacity="0.16" />
          <stop offset="1" stopColor="#FFB806" stopOpacity="0" />
        </linearGradient>
      </defs>

      {[80, 160, 240, 320].map((y) => (
        <line
          key={y}
          x1="0"
          y1={y}
          x2="1200"
          y2={y}
          stroke="rgba(255,255,255,0.05)"
          strokeDasharray="4 10"
        />
      ))}
      <line
        x1="300"
        y1="0"
        x2="300"
        y2="340"
        stroke="rgba(255,255,255,0.05)"
        strokeDasharray="4 10"
      />
      <line
        x1="900"
        y1="0"
        x2="900"
        y2="340"
        stroke="rgba(255,255,255,0.05)"
        strokeDasharray="4 10"
      />

      <path
        ref={areaRef}
        d="M -10 296 C 80 292, 140 220, 230 224 S 370 130, 460 156 S 600 268, 690 238 S 840 104, 940 128 S 1100 66, 1180 90 L 1180 340 L -10 340 Z"
        fill={`url(#cl-fill-${uid})`}
      />
      <path
        ref={pathRef}
        d="M -10 296 C 80 292, 140 220, 230 224 S 370 130, 460 156 S 600 268, 690 238 S 840 104, 940 128 S 1100 66, 1180 90"
        fill="none"
        stroke={`url(#cl-stroke-${uid})`}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle
        ref={dotRef}
        cx="1180"
        cy="90"
        r="7"
        fill="#FFB806"
        className="pulse-dot"
      />
    </svg>
  );
}
