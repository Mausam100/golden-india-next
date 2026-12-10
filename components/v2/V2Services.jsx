import Image from "next/image";
import { copy, occasions, SITE } from "@/data/menu";
import Reveal from "./Reveal";

// The live home page's two service sections: Special Menus, then Authentic Indian Catering.
export default function V2Services() {
  return (
    <>
      <section id="services" className="relative overflow-hidden border-t border-[#d8a45e]/15 py-24 md:py-32">
        <div className="pointer-events-none absolute top-1/2 left-1/4 size-[520px] -translate-y-1/2 rounded-full bg-[#b9772a]/15 blur-[120px]" />
        <div className="relative mx-auto grid max-w-[1240px] items-center gap-12 px-4 md:px-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16">
          <Reveal className="relative">
            <Image
              src="/site/special-menus.webp"
              alt="Golden India vegan, vegetarian and Jain menu cards"
              width={918}
              height={575}
              sizes="(min-width: 1024px) 640px, 100vw"
              className="h-auto w-full drop-shadow-[0_30px_40px_#000c]"
            />
          </Reveal>
          <Reveal delay={120}>
            <p className="v2-eyebrow">Special menus</p>
            <h2 className="mt-5 text-5xl leading-[0.98] font-extrabold tracking-[-0.04em] sm:text-6xl">
              Specially crafted
              <br />
              <span className="v2-serif font-semibold text-[#e8b86a] italic">for special moments.</span>
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-white/65">{copy.specialMenus}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {["Vegetarian menu", "Vegan menu", "Jain menu"].map((m) => (
                <li key={m} className="rounded-full border border-[#d8a45e]/30 bg-[#d8a45e]/10 px-4 py-1.5 text-sm text-[#f0d3a0]">
                  {m}
                </li>
              ))}
            </ul>
            <a href={`${SITE}/special-menu/`} target="_blank" rel="noreferrer" className="v2-btn v2-btn-cream mt-8">
              Explore our specials <span aria-hidden="true">↗</span>
            </a>
          </Reveal>
        </div>
      </section>

      <section id="catering" className="relative border-t border-[#d8a45e]/15 bg-[#140d0b] py-24 md:py-32">
        <div className="mx-auto grid max-w-[1240px] gap-12 px-4 md:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
          <Reveal className="flex flex-col items-start justify-center">
            <p className="v2-eyebrow">Catering, the golden way</p>
            <h2 className="mt-5 text-5xl leading-[0.98] font-extrabold tracking-[-0.04em] sm:text-6xl">
              Authentic Indian
              <br />
              <span className="v2-serif font-semibold text-[#e8b86a] italic">catering.</span>
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-white/70">{copy.cateringHome}</p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/50">{copy.catering}</p>

            <ul className="mt-8 grid grid-cols-2 gap-3">
              {occasions.map(([title, text]) => (
                <li key={title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <h3 className="text-[15px] font-bold tracking-tight">{title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/55">{text}</p>
                </li>
              ))}
            </ul>

            <a href={`${SITE}/catering/`} target="_blank" rel="noreferrer" className="v2-btn v2-btn-cream mt-8 self-start">
              Plan your catering with us <span aria-hidden="true">↗</span>
            </a>
          </Reveal>

          <Reveal delay={120} className="relative flex items-center justify-center gap-3 self-center sm:gap-4">
            <div className="pointer-events-none absolute inset-x-[8%] bottom-[8%] h-2/3 rounded-full bg-[#8a1a2c]/35 blur-[90px]" />
            {[
              ["/site/catering-private.webp", "A private dinner set by Golden India", 406, 462, "Private gatherings", "w-[31%] translate-y-10"],
              ["/site/catering-wedding.webp", "A Golden India wedding table in gold and red", 406, 462, "Weddings & engagements", "w-[42%] -translate-y-4"],
              ["/site/dining.png", "A Golden India dining room laid for an event", 288, 341, "Corporate events", "w-[31%] translate-y-10"],
            ].map(([src, alt, w, h, label, cls]) => (
              <figure key={src} className={`relative ${cls}`}>
                <Image src={src} alt={alt} width={w} height={h} sizes="(min-width: 1024px) 280px, 40vw" className="h-auto w-full drop-shadow-[0_24px_30px_#000c]" />
                <figcaption className="mt-3 text-center text-xs font-semibold text-white/60">{label}</figcaption>
              </figure>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
