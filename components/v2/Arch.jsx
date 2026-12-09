// Scalloped arch: one big arch plus a ring of small circles on its edge.
// Layers: gold outline ring, dark gap, colour fill, light-to-dark shine, star pattern, mandala.
const bumps = Array.from({ length: 13 }, (_, i) => {
  const a = Math.PI + (i * Math.PI) / 12;
  // Rounded so server and browser print identical numbers (avoids a hydration mismatch).
  return [Math.round((200 + 200 * Math.cos(a)) * 100) / 100, Math.round((200 + 200 * Math.sin(a)) * 100) / 100];
});

function Shape({ fill, style }) {
  return (
    <g fill={fill} style={style}>
      <rect x="-22" y="200" width="444" height="240" />
      <circle cx="200" cy="200" r="200" />
      {bumps.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="22" />
      ))}
    </g>
  );
}

const grow = (k) => ({ transform: `translate(200px, 440px) scale(${k}) translate(-200px, -440px)`, transformOrigin: "0 0" });

export default function Arch({ color, className = "", style }) {
  return (
    <svg viewBox="-30 -30 460 480" preserveAspectRatio="none" className={className} style={style} aria-hidden="true">
      <defs>
        <linearGradient id="archShine" gradientUnits="userSpaceOnUse" x1="0" y1="-24" x2="0" y2="440">
          <stop offset="0" stopColor="#fff" stopOpacity="0.28" />
          <stop offset="0.55" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.25" />
        </linearGradient>
        <pattern id="archStars" width="46" height="46" patternUnits="userSpaceOnUse">
          <path d="M23 15l2.2 5.8 5.8 2.2-5.8 2.2L23 31l-2.2-5.8L15 23l5.8-2.2z" fill="#fff" fillOpacity="0.2" />
        </pattern>
      </defs>
      <Shape fill="#d8a45e" style={grow(1.05)} />
      <Shape fill="#0d0908" style={grow(1.034)} />
      <Shape fill={color} style={{ transition: "fill 0.9s" }} />
      <Shape fill="url(#archShine)" />
      <Shape fill="url(#archStars)" />
      <g fill="none" stroke="#000" strokeOpacity="0.28">
        <circle cx="200" cy="250" r="128" strokeWidth="10" />
        <circle cx="200" cy="250" r="104" strokeWidth="2" />
      </g>
      <g fill="#000" fillOpacity="0.22">
        {Array.from({ length: 14 }, (_, i) => (
          <path key={i} transform={`rotate(${i * (360 / 14)} 200 250)`} d="M200 112c12 20 12 40 0 60c-12-20-12-40 0-60z" />
        ))}
      </g>
      <path d="M24 440V200a176 176 0 0 1 352 0v240" fill="none" stroke="#f7f1e5" strokeOpacity="0.4" strokeWidth="1.5" />
    </svg>
  );
}
