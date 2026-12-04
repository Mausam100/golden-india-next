"use client";

import Image from "next/image";
import { useTable } from "./TableContext";

const links = [
  ["Menu", "#menu"],
  ["Kitchen", "#kitchen"],
  ["Story", "#story"],
  ["Wine", "#cellar"],
  ["Visit", "#visit"],
];

export default function Navbar() {
  const { count } = useTable();
  return (
    <header className="sticky top-0 z-40 border-b border-cream/10 bg-espresso/90 text-ivory backdrop-blur">
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-x-4 px-5 py-3 md:px-10">
        <a href="#top" aria-label="Golden India, back to top">
          <Image src="/site/logo.svg" alt="Golden India" width={150} height={47} loading="eager" className="h-auto w-28 sm:w-36" />
        </a>
        <nav aria-label="Primary" className="order-3 flex w-full flex-wrap justify-center gap-x-4 gap-y-2 pt-3 sm:gap-x-7 md:order-none md:w-auto md:pt-0">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="text-[11px] tracking-[0.22em] uppercase opacity-70 transition hover:text-blush hover:opacity-100">
              {label}
            </a>
          ))}
        </nav>
        <a
          href="#menu"
          className="flex items-center gap-2 rounded-full border border-cream/20 py-1.5 pr-1.5 pl-3 text-[11px] tracking-[0.18em] whitespace-nowrap uppercase transition hover:border-blush"
        >
          Table 04
          <span aria-label={`${count} items on your table`} className="grid h-6 min-w-6 place-items-center rounded-full bg-terracotta px-1.5 text-espresso">
            {count}
          </span>
        </a>
      </div>
    </header>
  );
}
