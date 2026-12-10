"use client";

import Image from "next/image";
import Link from "next/link";
import { ORDER_URL } from "@/data/menu";
import { useTable } from "@/components/TableContext";

// Same sections as the live site: About us, Our restaurants, Special menu, Catering.
const links = [
  ["About us", "#story"],
  ["Our restaurants", "#cities"],
  ["Special menu", "#services"],
  ["Catering", "#catering"],
];

export default function V2Nav() {
  const { count } = useTable();
  return (
    <header className="sticky top-3 z-40 mb-[-4.6rem] px-3 sm:px-5">
      <div className="v2-glass mx-auto flex max-w-[1180px] items-center justify-between gap-3 rounded-full py-2 pr-2 pl-5 !bg-[#0d0908]/70">
        <a href="#top" aria-label="Golden India, top">
          <Image src="/site/logo.svg" alt="Golden India" width={150} height={47} loading="eager" className="h-auto w-24 sm:w-32" />
        </a>
        <nav aria-label="Primary" className="hidden gap-1 lg:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap text-white/75 transition hover:bg-white/10 hover:text-white">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#table" className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-white/70 hover:text-white sm:flex">
            Table
            <span className="grid min-w-5 place-items-center rounded-full bg-[#e8a03c] px-1.5 text-[11px] font-bold text-[#1a100c]">{count}</span>
          </a>
          <a href="#reserve" className="v2-btn v2-btn-line !px-5 !py-2.5">
            Book a table
          </a>
          <a href={ORDER_URL} target="_blank" rel="noreferrer" className="v2-btn v2-btn-cream hidden !px-5 !py-2.5 lg:inline-flex">
            Order online
          </a>
        </div>
      </div>
    </header>
  );
}
