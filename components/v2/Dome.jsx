// The hero / showcase arch, redrawn from the reference: straight sides and a top made of
// seven big rounded lobes (the middle one tallest). Layers, bottom to top: thin gold outline,
// dark gap, flat colour, soft light, small flower pattern, green mandala with leaves.
const r2 = (v) => Math.round(v * 100) / 100;
const W = 440;
const LOBE_X = [40, 100, 160, 220, 280, 340, 400];
const LOBE_DROP = [66, 36, 13, 0, 13, 36, 66];
const R = 36;
const TOP = 40;

function Shape({ fill, scale = 1, style, H }) {
  const lobes = LOBE_X.map((x, i) => [x, TOP + LOBE_DROP[i]]);
  return (
    <g fill={fill} style={style} transform={scale === 1 ? undefined : `translate(220 ${H}) scale(${scale}) translate(-220 ${-H})`}>
      <rect x={LOBE_X[0] - R} y={lobes[0][1]} width={W - 8} height={H - lobes[0][1]} />
      <polygon points={`${lobes.map(([x, y]) => `${x},${y}`).join(" ")} ${LOBE_X[6]},${H} ${LOBE_X[0]},${H}`} />
      {lobes.map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r={R} />
      ))}
    </g>
  );
}

export default function Dome({ color, className = "", tall = false }) {
  const H = tall ? 540 : 364;
  const MX = 220;
  const MY = r2(TOP + (H - TOP) * (tall ? 0.46 : 0.52));
  const MR = tall ? 118 : 112;

  const leaves = Array.from({ length: 14 }, (_, i) => i * (360 / 14));

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} aria-hidden="true">
      <defs>
        <linearGradient id="domeShine" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={H}>
          <stop offset="0" stopColor="#fff" stopOpacity="0.28" />
          <stop offset="0.55" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.28" />
        </linearGradient>
        <pattern id="domeDots" width="46" height="46" patternUnits="userSpaceOnUse">
          <g fill="#fff" fillOpacity="0.26">
            <circle cx="23" cy="23" r="3.2" />
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <circle key={a} cx={r2(23 + 7.5 * Math.cos((a * Math.PI) / 180))} cy={r2(23 + 7.5 * Math.sin((a * Math.PI) / 180))} r="2.4" />
            ))}
          </g>
        </pattern>
      </defs>

      <Shape H={H} fill="#e6c68e" scale={1.03} />
      <Shape H={H} fill="#0d0908" scale={1.017} />
      <Shape H={H} fill={color} style={{ transition: "fill 0.9s" }} />
      <Shape H={H} fill="url(#domeDots)" />
      <Shape H={H} fill="url(#domeShine)" />

      <g transform={`translate(${MX} ${MY})`}>
        <circle r={MR} fill="none" stroke="#0f6b5e" strokeOpacity="0.85" strokeWidth="2" strokeDasharray="4 5" />
        <circle r={MR - 40} fill="none" stroke="#0f6b5e" strokeOpacity="0.55" strokeWidth="1.5" />
        {leaves.map((a) => (
          <path key={a} transform={`rotate(${r2(a)})`} d={`M0 ${-(MR - 8)}C14 ${-(MR - 28)} 14 ${-(MR - 52)} 0 ${-(MR - 62)}C-14 ${-(MR - 52)} -14 ${-(MR - 28)} 0 ${-(MR - 8)}z`} fill="#0f6b5e" fillOpacity="0.9" />
        ))}
      </g>
    </svg>
  );
}
