import Image from "next/image";
import { SITE } from "@/data/menu";

const cards = [
  {
    title: "Special menus",
    text: "Indulge in a curated culinary journey with our exclusive special menus: vegetarian, vegan and Jain, crafted to celebrate the rich heritage of Indian cuisine.",
    cta: "Explore our specials",
    href: `${SITE}/special-menu/`,
    src: "/site/special-menus.webp",
    w: 918,
    h: 575,
  },
  {
    title: "Weddings & engagements",
    text: "Celebrate love with a royal Indian feast. Festive celebrations with traditional flavours for joyous moments.",
    cta: "Plan your catering with us",
    href: `${SITE}/catering/`,
    src: "/site/catering-wedding.webp",
    w: 406,
    h: 462,
  },
  {
    title: "Private & corporate",
    text: "Intimate setups for close circles, and professional menus that impress, with custom menus and live food stations.",
    cta: "Plan your catering with us",
    href: `${SITE}/catering/`,
    src: "/site/catering-private.webp",
    w: 406,
    h: 462,
  },
];

export default function OccasionsSection() {
  return (
    <section id="catering" aria-labelledby="occasions-title" className="anchor bg-plum text-ivory">
      <div className="mx-auto max-w-[1400px] px-5 py-24 text-center md:px-10">
        <p className="eyebrow justify-center">Special menus · Catering</p>
        <h2 id="occasions-title" data-reveal className="mt-4 font-display text-4xl text-gold sm:text-5xl">
          Authentic Indian catering
        </h2>
        <p data-reveal className="mx-auto mt-5 max-w-xl leading-relaxed text-ivory/70">
          From intimate gatherings to grand celebrations, savour authentic Indian flavours crafted to make every event unforgettable.
        </p>
        <ul className="mt-14 grid items-end gap-10 md:grid-cols-3">
          {cards.map((c) => (
            <li key={c.title} className="group">
              <div data-unveil className="grid h-80 place-items-end">
                <Image
                  src={c.src}
                  alt=""
                  width={c.w}
                  height={c.h}
                  className="mx-auto max-h-80 w-auto max-w-full object-contain transition-transform duration-700 group-hover:-translate-y-2"
                />
              </div>
              <h3 className="mt-5 font-display text-2xl">{c.title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-ivory/65">{c.text}</p>
              <a href={c.href} target="_blank" rel="noreferrer" className="btn mt-5 inline-block border border-gold/40 text-gold hover:bg-gold hover:text-espresso">
                {c.cta}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
