import Image from "next/image";
import { useId } from "react";

// Website bowls are transparent cut-outs and sit straight on the surface.
// The drink photos are cropped into a glass-rimmed circle.
export default function DishArt({ dish, className = "", loading = "lazy" }) {
  return (
    <span aria-hidden="true" className={`relative block aspect-square rounded-full ${dish.photo ? "glass overflow-hidden" : "plate-shadow"} ${className}`}>
      <Image src={dish.image} alt="" fill unoptimized loading={loading} className={dish.photo ? "rounded-full object-cover" : "object-contain"} style={dish.crop} />
    </span>
  );
}

export function RingText({ text, className = "" }) {
  const id = useId();
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <defs>
        <path id={id} d="M100 100m-80 0a80 80 0 1 1 160 0a80 80 0 1 1 -160 0" />
      </defs>
      <circle cx="100" cy="100" r="92" fill="none" stroke="currentColor" strokeWidth="0.35" />
      <circle cx="100" cy="100" r="72" fill="none" stroke="currentColor" strokeWidth="0.35" />
      <text fontSize="8.5" letterSpacing="2.4" fill="currentColor">
        <textPath href={`#${id}`} textLength="498">
          {text}
        </textPath>
      </text>
    </svg>
  );
}

const citrus = {
  lemon: { rind: "#e9c832", flesh: "#f6e583" },
  orange: { rind: "#e8801c", flesh: "#f9a93c" },
};

export function Garnish({ type, className = "" }) {
  return (
    <svg viewBox="0 0 100 100" className={`drop-shadow-[0_6px_6px_rgba(40,20,10,0.28)] ${className}`} aria-hidden="true">
      {citrus[type] ? (
        <>
          <circle cx="50" cy="50" r="46" fill={citrus[type].rind} />
          <circle cx="50" cy="50" r="41" fill="#fbf3d8" />
          {Array.from({ length: 9 }, (_, i) => (
            <path
              key={i}
              transform={`rotate(${i * 40} 50 50)`}
              d="M50 46L40 15Q50 9 60 15Z"
              fill={citrus[type].flesh}
              stroke={citrus[type].flesh}
              strokeWidth="2"
              strokeLinejoin="round"
            />
          ))}
        </>
      ) : type === "chilli" ? (
        <>
          <path d="M18 24c22 4 52 24 66 56-30-2-62-24-70-48z" fill="#b3261a" />
          <path d="M22 32c16 8 32 22 44 36" stroke="#e5604a" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M18 26L6 12" stroke="#4f7a2c" strokeWidth="6" strokeLinecap="round" />
        </>
      ) : (
        [0, 115, 235].map((a) => (
          <g key={a} transform={`rotate(${a} 50 50)`}>
            <path d="M50 52C28 44 28 18 50 4c22 14 22 40 0 48Z" fill={a ? "#4f8a34" : "#66a343"} />
            <path d="M50 52V10" stroke="#a9d07f" strokeWidth="1.5" />
          </g>
        ))
      )}
    </svg>
  );
}
