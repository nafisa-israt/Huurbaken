const G = 680; // ground line

const buildings = [
  { x: 30, w: 100, h: 260, c: "#1F4D3F" },
  { x: 140, w: 80, h: 380, c: "#C4562F" },
  { x: 230, w: 110, h: 310, c: "#0F2A24" },
  { x: 350, w: 90, h: 450, c: "#A8431F" },
  { x: 450, w: 110, h: 290, c: "#1F4D3F" },
];

export default function HeroArt() {
  return (
    <svg
      viewBox="0 0 600 750"
      className="absolute inset-0 h-full w-full"
      role="img"
      aria-label="City skyline at dusk"
    >
      <circle className="floaty" cx="470" cy="140" r="48" fill="#E8A87C" />

      <g className="drift" opacity="0.85">
        <ellipse cx="130" cy="120" rx="52" ry="16" fill="#FFFFFF" />
        <ellipse cx="168" cy="108" rx="34" ry="14" fill="#FFFFFF" />
      </g>
      <g className="drift" opacity="0.7" style={{ animationDuration: "30s" }}>
        <ellipse cx="300" cy="190" rx="44" ry="12" fill="#FFFFFF" />
        <ellipse cx="330" cy="180" rx="28" ry="11" fill="#FFFFFF" />
      </g>

      {buildings.map((b, i) => {
        const cols = Math.floor((b.w - 20) / 26);
        const rows = Math.floor((b.h - 40) / 40);
        const top = G - b.h;
        const wins = [];
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const lit = (c + r * 2) % 3 !== 0;
            wins.push(
              <rect
                key={`${r}-${c}`}
                className={lit ? "win" : undefined}
                style={lit ? { animationDelay: `${((c * 7 + r * 3) % 9) * 0.5}s` } : undefined}
                x={b.x + 14 + c * 26}
                y={top + 30 + r * 40}
                width="14"
                height="20"
                rx="2"
                fill={lit ? "#F6D9A0" : "#F6F1E7"}
                opacity={lit ? 1 : 0.25}
              />
            );
          }
        }
        return (
          <g key={i} className="rise" style={{ animationDelay: `${0.3 + i * 0.12}s` }}>
            <polygon
              points={`${b.x - 4},${top} ${b.x + b.w / 2},${top - 24} ${b.x + b.w + 4},${top}`}
              fill="#0B1F1A"
            />
            <rect x={b.x} y={top} width={b.w} height={b.h} fill={b.c} />
            {wins}
            <rect
              x={b.x + b.w / 2 - 9}
              y={G - 30}
              width="18"
              height="30"
              rx="3"
              fill="#F6F1E7"
              opacity="0.85"
            />
          </g>
        );
      })}

      <rect x="0" y={G} width="600" height="70" fill="#0F2A24" />
    </svg>
  );
}