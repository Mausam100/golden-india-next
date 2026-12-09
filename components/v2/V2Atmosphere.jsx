import Image from "next/image";
import { dishById, heroIds } from "@/data/menu";
import Arch from "./Arch";
import Reveal from "./Reveal";

export default function V2Atmosphere() {
  const loop = [...heroIds, ...heroIds];
  return (
    <section id="story" className="relative overflow-hidden border-t border-[#d8a45e]/15 bg-[#140d0b] pt-24 md:pt-32">
      <div className="mx-auto grid max-w-[1300px] items-center gap-12 px-5 md:px-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <Reveal>
          <p className="v2-eyebrow">Golden Legacy</p>
          <h2 className="mt-5 text-5xl leading-[0.98] font-extrabold tracking-[-0.04em] text-white sm:text-7xl">Come hungry.</h2>
          <p className="v2-serif mt-2 text-5xl text-[#cfc3b6] italic sm:text-6xl">Leave in awe.</p>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-[#a89b91]">
            At Golden India we bring the authentic taste of India to the Swiss Alps. Traditional flavours with a modern touch, made from the freshest ingredients and plated the moment the tadka is poured.
          </p>
          <ul className="mt-8 grid max-w-md grid-cols-3 gap-4 border-t border-[#d8a45e]/25 pt-6 text-center">
            {[
              ["8", "Restaurants"],
              ["7", "Days in Zürich"],
              ["2", "Daily services"],
            ].map(([v, l]) => (
              <li key={l}>
                <p className="text-3xl font-extrabold tracking-tight text-[#d8a45e]">{v}</p>
                <p className="mt-1 text-[10px] font-bold tracking-[0.16em] text-[#a89b91] uppercase">{l}</p>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={150} className="relative mx-auto w-full max-w-[560px]">
          <Arch color="#6e1322" className="w-full" />
          <div className="absolute inset-x-[11.5%] top-[11%] bottom-[3%] overflow-hidden rounded-t-[999px] border border-[#f7f1e5]/40">
            <Image src="/site/room.png" alt="Inside a Golden India dining room" fill sizes="(min-width: 1024px) 520px, 90vw" className="object-cover" />
          </div>
        </Reveal>
      </div>

      <div className="relative mt-20 pb-20" aria-label="From the pass">
        <div className="mx-auto mb-8 flex max-w-[1300px] items-center justify-between px-5 md:px-10">
          <p className="v2-eyebrow">The pass</p>
          <p className="text-[9px] font-bold tracking-[0.22em] text-[#a89b91] uppercase">Live from the tandoor</p>
        </div>
        <div className="relative overflow-hidden">
          <div className="absolute inset-x-0 bottom-[1.6rem] z-0 h-2.5 bg-gradient-to-r from-[#5a3a14] via-[#f0c878] to-[#5a3a14] shadow-[0_8px_18px_#000a]" />
          <ul className="v2-marquee relative z-10 flex w-max gap-12 px-5 pb-8">
            {loop.map((id, k) => (
              <li key={`${id}${k}`} className="w-36 shrink-0 sm:w-44" aria-hidden={k >= heroIds.length}>
                <span className="block rounded-full border-[3px] border-[#c4883b]/80 bg-[#240810] p-1.5 shadow-[0_14px_20px_#000b]">
                  <img src={dishById(id).image} alt={k < heroIds.length ? dishById(id).name : ""} className="w-full" />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
