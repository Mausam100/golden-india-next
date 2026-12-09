// A plain cream half-disc with a petal pattern in the dish colour (the backdrop behind the title).
const r2 = (v) => Math.round(v * 100) / 100;
const outer = Array.from({ length: 13 }, (_, i) => -90 + i * 15);
const inner = Array.from({ length: 9 }, (_, i) => -72 + i * 18);
const dots = Array.from({ length: 19 }, (_, i) => {
  const a = ((-90 + i * 10) * Math.PI) / 180;
  return [r2(200 + 104 * Math.sin(a)), r2(200 - 104 * Math.cos(a))];
});

export default function Sun({ color, className = "" }) {
  const tint = { fill: color, transition: "fill 0.9s", stroke: color };
  return (
    <svg viewBox="0 0 400 204" className={`overflow-visible ${className}`} aria-hidden="true">
      <path d="M0 204A200 200 0 0 1 400 204Z" fill="#f6efe0" />
      <rect x="0" y="200" width="400" height="90" fill="#f6efe0" />
      <path d="M8 204A192 192 0 0 1 392 204" fill="none" strokeWidth="1.6" strokeDasharray="3 5" style={{ stroke: color, transition: "stroke 0.9s" }} />
      <g transform="translate(200 202)">
        {outer.map((a) => (
          <path key={a} transform={`rotate(${a})`} d="M0 -176C15 -152 15 -128 0 -112C-15 -128 -15 -152 0 -176Z" style={tint} strokeWidth="0" />
        ))}
        {inner.map((a) => (
          <path key={a} transform={`rotate(${a})`} d="M0 -88C13 -68 13 -48 0 -34C-13 -48 -13 -68 0 -88Z" fill="none" strokeWidth="2" style={{ stroke: color, transition: "stroke 0.9s" }} />
        ))}
      </g>
      {dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.4" style={tint} strokeWidth="0" />
      ))}
    </svg>
  );
}
