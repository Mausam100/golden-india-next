import Image from "next/image";
import { SITE } from "@/data/menu";

const cards = [
  {
    title: "Special menus",
    text: "A curated culinary journey, thoughtfully crafted to celebrate the rich heritage and vibrant flavours of Indian cuisine.",
    cta: "Explore our specials",
    href: `${SITE}/special-menu/`,
    src: "/site/special-menus.webp",
    w: 918,
    h: 575,
  },
  {
    title: "Weddings and celebrations",
    text: "Celebrate love with a royal Indian feast, or mark a festive occasion with traditional flavours.",
    cta: "Plan your catering",
    href: `${SITE}/catering/`,
    src: "/site/catering-wedding.webp",
    w: 406,
    h: 462,
  },
  {
    title: "Private gatherings",
    text: "Intimate set-ups for close circles, with custom menus and live food stations.",
    cta: "Plan your catering",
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
        <p className="eyebrow justify-center">Catering, the golden way</p>
        <h2 id="occasions-title" data-reveal className="mt-4 font-display text-4xl text-gold sm:text-5xl">
          For every occasion
        </h2>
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
