/**
 * Abstract globe with connection arcs. Purely illustrative:
 * the points do not represent real locations or countries of operation.
 */
const MERIDIANS = [200, 168, 124, 70, 18];
const PARALLELS = [-150, -100, -50, 0, 50, 100, 150];

const NODES = [
  { x: 168, y: 196 },
  { x: 300, y: 150 },
  { x: 384, y: 250 },
  { x: 232, y: 332 },
  { x: 330, y: 372 },
  { x: 128, y: 300 },
];

const ARCS = [
  "M168 196 Q230 110 300 150",
  "M300 150 Q372 170 384 250",
  "M168 196 Q170 280 232 332",
  "M232 332 Q300 300 384 250",
  "M232 332 Q280 380 330 372",
  "M128 300 Q160 250 168 196",
];

export function GlobeVisual({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 520 520"
      role="img"
      aria-label="Abstract illustration of a connected global network"
      className={className}
    >
      <circle cx="260" cy="260" r="248" className="fill-none stroke-navy/10" strokeDasharray="2 8" />
      <circle cx="260" cy="260" r="200" className="fill-white stroke-navy/25" strokeWidth="1.2" />
      {MERIDIANS.map((rx) => (
        <ellipse
          key={rx}
          cx="260"
          cy="260"
          rx={rx}
          ry="200"
          className="fill-none stroke-navy/15"
          strokeWidth="1"
        />
      ))}
      {PARALLELS.map((dy) => {
        const half = Math.sqrt(200 * 200 - dy * dy);
        return (
          <ellipse
            key={dy}
            cx="260"
            cy={260 + dy}
            rx={half}
            ry={half * 0.12}
            className="fill-none stroke-navy/15"
            strokeWidth="1"
          />
        );
      })}
      {ARCS.map((d) => (
        <path
          key={d}
          d={d}
          className="animate-dash fill-none stroke-teal"
          strokeWidth="1.8"
          strokeDasharray="6 8"
          strokeLinecap="round"
        />
      ))}
      {NODES.map((node, index) => (
        <g key={`${node.x}-${node.y}`}>
          <circle
            cx={node.x}
            cy={node.y}
            r="9"
            className="animate-node fill-teal"
            style={{ animationDelay: `${index * 0.5}s` }}
          />
          <circle cx={node.x} cy={node.y} r="5.5" className="fill-navy" />
          <circle cx={node.x} cy={node.y} r="2.2" className="fill-gold" />
        </g>
      ))}
    </svg>
  );
}
