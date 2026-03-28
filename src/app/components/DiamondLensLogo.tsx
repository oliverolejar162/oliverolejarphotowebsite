/**
 * Oliver Olejár Photography — Diamond gemstone logo.
 * Classic brilliant-cut diamond silhouette: flat table (top), angled crown,
 * girdle at widest point, tapering pavilion to a culet point at the bottom.
 * Interior facet lines give depth without complexity.
 */
export function DiamondLensLogo({
  size = 40,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  // Key coordinates (viewBox 0 0 64 64)
  // Table:   y=4,  x=15..49
  // Girdle:  y=24, x=4..60
  // Culet:   (32, 60)
  const tableY = 4;
  const tableL = 15;
  const tableR = 49;
  const girdleY = 24;
  const girdleL = 4;
  const girdleR = 60;
  const culetX = 32;
  const culetY = 60;
  const cx = 32; // horizontal center

  const outline = `M${tableL},${tableY} L${tableR},${tableY} L${girdleR},${girdleY} L${culetX},${culetY} L${girdleL},${girdleY} Z`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Very subtle fill so the gem reads as solid */}
      <path d={outline} fill="rgba(201,169,110,0.05)" />

      {/* Main diamond outline */}
      <path d={outline} stroke="#C9A96E" strokeWidth="1.3" strokeLinejoin="miter" />

      {/* ── Crown facets ── */}

      {/* Girdle line (widest horizontal) */}
      <line x1={girdleL} y1={girdleY} x2={girdleR} y2={girdleY} stroke="#C9A96E" strokeWidth="0.85" opacity="0.55" />

      {/* Table-corner → girdle-centre (inner star facets) */}
      <line x1={tableL} y1={tableY} x2={cx} y2={girdleY} stroke="#C9A96E" strokeWidth="0.75" opacity="0.5" />
      <line x1={tableR} y1={tableY} x2={cx} y2={girdleY} stroke="#C9A96E" strokeWidth="0.75" opacity="0.5" />

      {/* Table-centre → girdle-centre (vertical crown centre) */}
      <line x1={cx} y1={tableY} x2={cx} y2={girdleY} stroke="#C9A96E" strokeWidth="0.6" opacity="0.3" />

      {/* Cross bezel facets (table corner → opposite girdle edge) */}
      <line x1={tableL} y1={tableY} x2={girdleR} y2={girdleY} stroke="#C9A96E" strokeWidth="0.5" opacity="0.18" />
      <line x1={tableR} y1={tableY} x2={girdleL} y2={girdleY} stroke="#C9A96E" strokeWidth="0.5" opacity="0.18" />

      {/* ── Pavilion facets ── */}

      {/* Pavilion centre line (girdle-centre → culet) */}
      <line x1={cx} y1={girdleY} x2={culetX} y2={culetY} stroke="#C9A96E" strokeWidth="0.75" opacity="0.4" />

      {/* Pavilion cross facets (girdle-edge → culet each side) */}
      {/* already part of the outline, add inner half-way helpers */}
      <line x1={girdleL + 14} y1={girdleY} x2={culetX} y2={culetY} stroke="#C9A96E" strokeWidth="0.5" opacity="0.2" />
      <line x1={girdleR - 14} y1={girdleY} x2={culetX} y2={culetY} stroke="#C9A96E" strokeWidth="0.5" opacity="0.2" />

      {/* ── Accents ── */}

      {/* Girdle centre highlight */}
      <circle cx={cx} cy={girdleY} r="1.4" fill="#C9A96E" opacity="0.55" />

      {/* Tiny culet dot */}
      <circle cx={culetX} cy={culetY} r="1" fill="#C9A96E" opacity="0.35" />
    </svg>
  );
}