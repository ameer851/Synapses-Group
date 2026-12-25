type Props = { width?: number; inverted?: boolean; className?: string };

export function LogoFull({ width = 520, inverted = false, className }: Props) {
  const divider = inverted ? "#ccc" : "#282828";
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 620 220"
      width={width}
      height={width * 220 / 620}
      style={{ display: "block", maxWidth: "100%", height: "auto" }}
      className={className}
      role="img"
      aria-label="Synapses Group"
    >
      <defs>
        <linearGradient id="synapses-title">
          <stop offset="0%" stopColor={inverted ? "#555" : "#888"} />
          <stop offset="55%" stopColor={inverted ? "#111" : "#e8e8e8"} />
          <stop offset="100%" stopColor={inverted ? "#555" : "#999"} />
        </linearGradient>
      </defs>
      <image
        href="/synapses-network.webp"
        x="8" y="15" width="174" height="174"
        className={inverted ? "invert" : "synapses-pulse"}
      />
      <line x1="192" y1="28" x2="192" y2="182" stroke={divider} />
      <text x="210" y="108" fontFamily="Rajdhani,sans-serif" fontSize="50" fontWeight="600" fill="url(#synapses-title)">SYNAPSES</text>
      <line x1="210" y1="118" x2="600" y2="118" stroke={divider} strokeWidth=".8" />
      <text x="212" y="140" fontFamily="Rajdhani,sans-serif" fontSize="16" fontWeight="500" fill="#666">GROUP</text>
      <text x="212" y="164" fontFamily="Courier New,monospace" fontSize="9" fill={inverted ? "#bbb" : "#464646"}>AUTONOMOUS INTELLIGENCE · EST. 2025</text>
    </svg>
  );
}
