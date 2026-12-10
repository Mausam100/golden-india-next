import Image from "next/image";
import { copy, dishById, fullName, HOURS, ORDER_URL, restaurants, SITE } from "@/data/menu";
import Reveal from "./Reveal";
import { cityRows } from "./data";

// Bento layout: two big cards and two smaller ones, each a full-bleed photo with a glass info panel.
const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

export default function V2Cities() {
  const others = restaurants.filter((r) => !cityRows.some((c) => c.id === r.id));
  return (
    <section id="cities" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1240px] px-4 md:px-8">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="v2-eyebrow">Serving tradition across cities</p>
            <h2 className="mt-5 text-5xl leading-[0.98] font-extrabold tracking-[-0.04em] sm:text-7xl">
              One kitchen,
              <br />
              <span className="v2-serif bg-gradient-to-r from-[#f7d9a8] to-[#e8a03c] bg-clip-text font-semibold text-transparent italic">eight cities.</span>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-white/60">
            {copy.tradition}
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-4 lg:grid-cols-12">
          {cityRows.map((c, k) => {
            const r = restaurants.find((x) => x.id === c.id);
            const dish = dishById(c.dish);
            return (
              <li key={c.id} className={spans[k % 4]}>
                <Reveal delay={(k % 2) * 120} className="group relative h-full min-h-[520px] lg:min-h-[460px] overflow-hidden rounded-[2rem] border border-white/10">
                  <Image src={`/photos/restaurants/${r.id}.webp`} alt={`Golden India ${r.city}`} fill sizes="(min-width: 1024px) 700px, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0" style={{ background: `linear-gradient(to top, #0d0908 8%, #0d0908cc 32%, ${c.color}33 70%, transparent)` }} />
                  <span className="v2-glass absolute top-5 left-5 rounded-full px-3.5 py-1.5 text-xs font-semibold">
                    {String(k + 1).padStart(2, "0")} · {fullName(dish)}
                  </span>
                  <span className="absolute top-5 right-5 rounded-full bg-[#e8a03c] px-3.5 py-1.5 text-xs font-bold text-[#1a100c]">CHF {dish.price}</span>

                  <span className="absolute top-20 right-5 block aspect-square w-[30%] max-w-52 lg:top-auto lg:right-6 lg:bottom-[8.5rem] lg:w-[34%] rounded-full bg-[conic-gradient(from_200deg,#6b4518,#f3d68e,#a87430,#fbe7b0,#6b4518,#e9c477,#8a5a1e,#f3d68e,#6b4518)] p-[4%] shadow-[0_22px_30px_#000c] transition duration-700 group-hover:-translate-y-2 group-hover:rotate-6">
                    <span className="block size-full overflow-hidden rounded-full bg-[#2a0a10]">
                      <img src={dish.image} alt="" className="size-full scale-[1.25] object-cover" />
                    </span>
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                    <h3 className="text-5xl leading-none font-extrabold tracking-[-0.04em] sm:text-6xl">{r.city}</h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-white/70">
                      {dish.note}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-white/55">
                      {r.address} · <a href={`tel:${r.phone.replace(/s/g, "")}`} className="hover:text-white">{r.phone}</a>
                      <br />
                      {HOURS.days} · Lunch {HOURS.lunch} · Dinner {HOURS.dinner}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2.5">
                      <a href={`${SITE}/restaurant/golden-india-${r.id}/`} target="_blank" rel="noreferrer" className="v2-btn v2-btn-cream">
                        Visit {r.city} <span aria-hidden="true">↗</span>
                      </a>
                      <a href={ORDER_URL} target="_blank" rel="noreferrer" className="v2-btn v2-btn-line">
                        Order online
                      </a>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <Reveal className="mt-14 flex flex-wrap items-center justify-center gap-2.5">
          <span className="mr-2 text-sm text-white/50">Also at</span>
          {others.map((r) => (
            <a key={r.id} href={`${SITE}/restaurant/golden-india-${r.id}/`} target="_blank" rel="noreferrer" className="v2-btn v2-btn-line !py-2.5">
              {r.city}
            </a>
          ))}
          <a href={`${SITE}/our-restaurants/`} target="_blank" rel="noreferrer" className="v2-btn v2-btn-cream !py-2.5">
            View all <span aria-hidden="true">↗</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
