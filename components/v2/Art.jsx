// Small hand-drawn SVGs: ingredients that fly out of the plate, and the decorations
// that sit around the arch. All are plain shapes so they scale cleanly.

const shadow = "drop-shadow-[0_8px_8px_rgba(0,0,0,0.5)]";

function Tomato() {
  return (
    <svg viewBox="0 0 100 100" className="size-full">
      <defs>
        <radialGradient id="tm" cx="38%" cy="32%" r="75%">
          <stop offset="0" stopColor="#ff6a4f" />
          <stop offset="0.6" stopColor="#d4231a" />
          <stop offset="1" stopColor="#8f130e" />
        </radialGradient>
      </defs>
      <ellipse cx="50" cy="56" rx="42" ry="38" fill="url(#tm)" />
      <path d="M50 22l-9 9-14-2 9 10-6 10 12-4 8 8 8-8 12 4-6-10 9-10-14 2z" fill="#3f8a2e" transform="translate(0 -6) scale(1 0.8) translate(0 8)" />
      <ellipse cx="34" cy="44" rx="9" ry="5" fill="#fff" fillOpacity="0.35" transform="rotate(-30 34 44)" />
    </svg>
  );
}
function Chilli() {
  return (
    <svg viewBox="0 0 100 100" className="size-full">
      <path d="M14 30C40 24 84 48 90 88 54 84 18 62 14 30z" fill="#c4261b" />
      <path d="M20 36c22 8 44 24 58 42" stroke="#ff7b63" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M16 30L6 14" stroke="#3f7a2a" strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}
function Coriander() {
  return (
    <svg viewBox="0 0 100 100" className="size-full">
      {[0, 120, 240].map((a) => (
        <g key={a} transform={`rotate(${a} 50 56)`}>
          <path d="M50 56C26 50 24 22 50 8c26 14 24 42 0 48z" fill="#4f9a38" />
          <path d="M50 56V14" stroke="#a8d783" strokeWidth="1.6" />
        </g>
      ))}
    </svg>
  );
}
function Lemon() {
  return (
    <svg viewBox="0 0 100 100" className="size-full">
      <circle cx="50" cy="50" r="46" fill="#e8c52c" />
      <circle cx="50" cy="50" r="40" fill="#fbf3d8" />
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} transform={`rotate(${i * 40} 50 50)`} d="M50 46L40 14Q50 8 60 14Z" fill="#f4e27a" stroke="#f4e27a" strokeWidth="2" strokeLinejoin="round" />
      ))}
    </svg>
  );
}
function Saffron() {
  return (
    <svg viewBox="0 0 100 100" className="size-full">
      {Array.from({ length: 16 }, (_, i) => (
        <path key={i} transform={`rotate(${i * 22.5 + 8} 50 50)`} d="M50 50c4-14 6-26 2-40" stroke="#c62810" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      ))}
      <circle cx="50" cy="50" r="6" fill="#8f1a0a" />
    </svg>
  );
}
function Garlic() {
  return (
    <svg viewBox="0 0 100 100" className="size-full">
      <path d="M50 8c4 10 6 14 10 20 22 6 34 24 30 44-4 16-22 22-40 22S14 88 10 72C6 52 18 34 40 28c4-6 6-10 10-20z" fill="#f1e6cf" />
      <path d="M50 28c-10 16-12 44-6 66M50 28c10 16 12 44 6 66M50 28c-22 12-28 40-18 60M50 28c22 12 28 40 18 60" stroke="#cdbb97" strokeWidth="2" fill="none" />
    </svg>
  );
}
function Cashew() {
  return (
    <svg viewBox="0 0 100 100" className="size-full">
      <path d="M72 14C94 24 96 56 74 78 58 94 30 94 16 78 8 68 18 62 28 68c10 6 22 4 30-6 8-10 10-24 8-34-2-10 0-16 6-14z" fill="#e5c58a" />
      <path d="M70 20c14 10 14 34-4 50" stroke="#f7e3b4" strokeWidth="4" fill="none" strokeLinecap="round" />
    </svg>
  );
}
function Cardamom() {
  return (
    <svg viewBox="0 0 100 100" className="size-full">
      <g transform="rotate(-25 50 50)">
        <ellipse cx="50" cy="34" rx="30" ry="15" fill="#8fb866" />
        <ellipse cx="50" cy="66" rx="30" ry="15" fill="#7aa553" />
        <path d="M24 34h52M24 66h52M36 22v24M50 20v28M64 22v24" stroke="#5c8a3a" strokeWidth="1.5" />
      </g>
    </svg>
  );
}
function Butter() {
  return (
    <svg viewBox="0 0 100 100" className="size-full">
      <rect x="14" y="22" width="68" height="62" rx="9" fill="#ffe9a1" />
      <path d="M14 36l14-14h54L68 36z" fill="#fff3c4" />
      <path d="M68 36l14-14v52L68 84z" fill="#f0cb64" />
      <rect x="14" y="36" width="54" height="48" rx="6" fill="#ffe08a" />
    </svg>
  );
}
function Pepper() {
  return (
    <svg viewBox="0 0 100 100" className="size-full">
      <path d="M50 24c-26-6-40 14-34 38 4 18 18 30 34 30s30-12 34-30c6-24-8-44-34-38z" fill="#e8851a" />
      <path d="M50 24c-8 14-8 46 0 68M32 30c-8 14-6 44 6 58M68 30c8 14 6 44-6 58" stroke="#f9b04a" strokeWidth="2" fill="none" />
      <path d="M50 24c0-8 2-12 8-16" stroke="#3f7a2a" strokeWidth="6" strokeLinecap="round" fill="none" />
    </svg>
  );
}

const map = { tomato: Tomato, chilli: Chilli, coriander: Coriander, lemon: Lemon, saffron: Saffron, garlic: Garlic, cashew: Cashew, cardamom: Cardamom, butter: Butter, pepper: Pepper };

// Real photographs (transparent WebP in /public/ingredients), one per ingredient type.
export function Ingredient({ type, className = "" }) {
  return (
    <span aria-hidden="true" className={`block ${shadow} ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/ingredients/${type}.webp`} alt="" draggable={false} className="block size-full object-contain" />
    </span>
  );
}

// Decorations that stay the same for every dish.
export function MintLeaf() {
  return (
    <svg viewBox="0 0 120 120" className="size-full" aria-hidden="true">
      {[0, 100, 200, 300].map((a, i) => (
        <g key={a} transform={`rotate(${a} 60 64)`}>
          <path d="M60 64C34 56 34 24 60 6c26 18 26 50 0 58z" fill={i % 2 ? "#3f8a34" : "#5aa83e"} />
          <path d="M60 64V14" stroke="#b6dd8f" strokeWidth="1.6" />
        </g>
      ))}
    </svg>
  );
}
export function Spoon() {
  return (
    <svg viewBox="0 0 60 200" className="size-full" aria-hidden="true">
      <defs>
        <linearGradient id="br" x1="0" x2="1">
          <stop offset="0" stopColor="#8a5a1c" />
          <stop offset="0.5" stopColor="#f0c878" />
          <stop offset="1" stopColor="#9a6a24" />
        </linearGradient>
      </defs>
      <ellipse cx="30" cy="36" rx="26" ry="32" fill="url(#br)" />
      <ellipse cx="30" cy="36" rx="19" ry="25" fill="#5b3a0e" fillOpacity="0.45" />
      <path d="M26 66h8l3 130h-14z" fill="url(#br)" />
    </svg>
  );
}
export function StarFlower() {
  return (
    <svg viewBox="0 0 100 100" className="size-full" aria-hidden="true">
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} transform={`rotate(${i * 45} 50 50)`} d="M50 50C40 34 44 14 50 4c6 10 10 30 0 46z" fill="#b8453a" />
      ))}
      <circle cx="50" cy="50" r="7" fill="#e8a44a" />
    </svg>
  );
}
export function Bloom() {
  return (
    <svg viewBox="0 0 100 100" className="size-full" aria-hidden="true">
      {Array.from({ length: 30 }, (_, i) => (
        <path key={i} transform={`rotate(${i * 12} 50 50)`} d="M50 50C47 34 48 20 50 6c2 14 3 28 0 44z" fill={i % 3 ? "#c6281a" : "#e8501f"} />
      ))}
      <circle cx="50" cy="50" r="8" fill="#7a140c" />
    </svg>
  );
}
export function CurryLeaf() {
  return (
    <svg viewBox="0 0 80 140" className="size-full" aria-hidden="true">
      <path d="M40 136V10" stroke="#3a6a2a" strokeWidth="3" />
      {Array.from({ length: 5 }, (_, i) => (
        <g key={i}>
          <path d={`M40 ${30 + i * 22}c-22-4-30-16-30-26 18 0 30 10 30 26z`} fill="#4a8a34" />
          <path d={`M40 ${40 + i * 22}c22-4 30-16 30-26-18 0-30 10-30 26z`} fill="#3f7a2c" />
        </g>
      ))}
    </svg>
  );
}
