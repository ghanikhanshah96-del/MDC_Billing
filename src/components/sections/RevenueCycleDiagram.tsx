import type React from "react";
import { revenueCycleStages } from "@/content/process";

/**
 * Original illustration of the revenue cycle: six stages arranged on a loop.
 * Purely explanatory, so it carries a text alternative for screen readers.
 */
export function RevenueCycleDiagram({ className }: { className?: string }) {
  const cx = 200;
  const cy = 200;
  const r = 140;
  const stages = revenueCycleStages;
  const points = stages.map((s, i) => {
    const angle = (-90 + (360 / stages.length) * i) * (Math.PI / 180);
    return { ...s, x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
  });

  return (
    <figure className={className}>
      <svg
        viewBox="0 0 400 400"
        className="h-auto w-full"
        role="img"
        aria-labelledby="rc-title rc-desc"
      >
        <title id="rc-title">The revenue cycle</title>
        <desc id="rc-desc">
          A loop of six stages: {stages.map((s) => s.label).join(", ")},
          returning to the start.
        </desc>
        <defs>
          <marker
            id="rc-arrow"
            viewBox="0 0 10 10"
            refX="5"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M0 0 10 5 0 10z" fill="#62AAA5" />
          </marker>
        </defs>

        <circle cx={cx} cy={cy} r={r + 34} fill="#EAF4F5" />
        <circle
          className="rc-ring"
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="#62AAA5"
          strokeWidth="2"
          strokeDasharray="3 7"
        />

        {/* Flow arrows between stages */}
        {points.map((p, i) => {
          const a1 = ((-90 + (360 / stages.length) * i + 14) * Math.PI) / 180;
          const a2 =
            ((-90 + (360 / stages.length) * (i + 1) - 14) * Math.PI) / 180;
          const x1 = cx + r * Math.cos(a1);
          const y1 = cy + r * Math.sin(a1);
          const x2 = cx + r * Math.cos(a2);
          const y2 = cy + r * Math.sin(a2);
          return (
            <path
              key={`arc-${p.label}`}
              d={`M${x1} ${y1} A${r} ${r} 0 0 1 ${x2} ${y2}`}
              fill="none"
              stroke="#62AAA5"
              strokeWidth="2.5"
              markerEnd="url(#rc-arrow)"
              className="rc-arc"
              style={{ "--d": `${500 + i * 160}ms` } as React.CSSProperties}
            />
          );
        })}

        {/* Centre */}
        <g className="rc-core">
          <circle cx={cx} cy={cy} r="74" fill="#FFFFFF" stroke="#DBE5EC" />
          <text
            x={cx}
            y={cy - 6}
            textAnchor="middle"
            className="font-display"
            fontSize="15"
            fontWeight="800"
            fill="#174A78"
          >
            Revenue
          </text>
          <text
            x={cx}
            y={cy + 14}
            textAnchor="middle"
            className="font-display"
            fontSize="15"
            fontWeight="800"
            fill="#174A78"
          >
            cycle
          </text>
        </g>

        {/* Stage nodes */}
        {points.map((p, i) => (
          <g key={p.label}>
            <circle
              className="rc-pulse"
              cx={p.x}
              cy={p.y}
              r="31"
              fill="none"
              stroke="#347FB8"
              strokeWidth="1.5"
              style={{ "--d": `${1600 + i * 460}ms` } as React.CSSProperties}
            />
            <g
              className="rc-node"
              style={{ "--d": `${200 + i * 160}ms` } as React.CSSProperties}
            >
              <circle
                cx={p.x}
                cy={p.y}
                r="31"
                fill="#FFFFFF"
                stroke="#347FB8"
                strokeWidth="2"
              />
              <text
                x={p.x}
                y={p.y - 4}
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill="#62AAA5"
              >
                {String(i + 1).padStart(2, "0")}
              </text>
              <text
                x={p.x}
                y={p.y + 10}
                textAnchor="middle"
                className="font-display"
                fontSize="11"
                fontWeight="700"
                fill="#174A78"
              >
                {p.label}
              </text>
            </g>
          </g>
        ))}
      </svg>
    </figure>
  );
}
