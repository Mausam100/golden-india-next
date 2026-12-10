import Image from "next/image";
import { BOOKING_URL, copy, GIFT_URL, occasions, ORDER_URL, SITE } from "@/data/menu";
import Reveal from "./Reveal";

// The live site's services: Special menu, Catering (four occasions) and the Golden Experience links.
const experience = [
  ["Order online", "Our dishes, ready to collect or deliver.", ORDER_URL],
  ["Book a table", "Reserve at any of our eight restaurants.", BOOKING_URL],
  ["Gift voucher", "Give a Golden India evening to someone you love.", GIFT_URL],
];

export default function V2Services() {
  return (
    <>
      <section id="services" className="relative border-t border-[#d8a45e]/15 py-24 md:py-32">
        <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-4 md:px-8 lg:grid-cols-2">
          <Reveal className="relative aspect-[918/575] overflow-hidden rounded-[2rem] border border-white/10">
            <Image src="/site/special-menus.webp" alt="A Golden India special menu spread" fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
          </Reveal>
          <Reveal delay={120}>
            <p className="v2-eyebrow">Special menu</p>
            <h2 className="mt-5 text-5xl leading-[0.98] font-extrabold tracking-[-0.04em] sm:text-6xl">
              Specially crafted
              <br />
              <span className="v2-serif font-semibold text-[#e8b86a] italic">for special moments.</span>
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-white/65">{copy.specialMenu}</p>
            <a href={`${SITE}/special-menu/`} target="_blank" rel="noreferrer" className="v2-btn v2-btn-cream mt-8">
              See the special menu <span aria-hidden="true">↗</span>
            </a>
          </Reveal>
        </div>
      </section>

      <section id="catering" className="relative border-t border-[#d8a45e]/15 bg-[#140d0b] py-24 md:py-32">
        <div className="mx-auto max-w-[1240px] px-4 md:px-8">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="v2-eyebrow">Catering</p>
              <h2 className="mt-5 text-5xl leading-[0.98] font-extrabold tracking-[-0.04em] sm:text-6xl">
                Catering,
                <br />
                <span className="v2-serif font-semibold text-[#e8b86a] italic">the golden way.</span>
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-white/60">{copy.catering}</p>
          </Reveal>

          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {occasions.map(([title, text], k) => (
              <li key={title}>
                <Reveal delay={k * 80} className="v2-glass flex h-full flex-col rounded-[1.6rem] p-6">
                  <span className="v2-mono text-xs text-[#e8b86a]">{String(k + 1).padStart(2, "0")}</span>
                  <h3 className="mt-6 text-xl font-bold tracking-tight">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{text}</p>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal className="mt-10 flex flex-wrap items-center gap-3">
            <a href={`${SITE}/catering/`} target="_blank" rel="noreferrer" className="v2-btn v2-btn-cream">
              Plan your catering <span aria-hidden="true">↗</span>
            </a>
            <span className="text-sm text-white/50">From grand to intimate, we bring flavour to every moment.</span>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="experience-title" className="relative border-t border-[#d8a45e]/15 py-20">
        <div className="mx-auto max-w-[1240px] px-4 md:px-8">
          <Reveal>
            <p className="v2-eyebrow">Golden Experience</p>
            <h2 id="experience-title" className="sr-only">
              Golden Experience
            </h2>
          </Reveal>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {experience.map(([title, text, href], k) => (
              <li key={title}>
                <Reveal delay={k * 80}>
                  <a href={href} target="_blank" rel="noreferrer" className="group flex items-center justify-between gap-4 rounded-[1.6rem] border border-white/10 bg-white/[0.03] p-6 transition hover:border-[#e8b86a]/60">
                    <span>
                      <span className="block text-xl font-bold tracking-tight">{title}</span>
                      <span className="mt-1 block text-sm text-white/55">{text}</span>
                    </span>
                    <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-[#efddb9] text-[#1a100c] transition group-hover:rotate-45">
                      ↗
                    </span>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
