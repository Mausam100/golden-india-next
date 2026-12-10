"use client";

import Image from "next/image";
import { useRef } from "react";
import { copy, restaurants, SITE } from "@/data/menu";
import { gsap, useGSAP } from "@/lib/gsap";

export default function RestaurantsSection() {
  const root = useRef(null);
  const track = useRef(null);

  // Desktop: the section pins and vertical scroll walks along the eight rooms.
  // Elsewhere the row is an ordinary swipeable strip.
  useGSAP(
    () => {
      gsap.matchMedia().add("(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current;
        const distance = () => el.scrollWidth - el.parentElement.clientWidth;
        el.parentElement.style.overflowX = "hidden";
        gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "20% top", end: () => `+=${distance()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true },
        });
        return () => (el.parentElement.style.overflowX = "");
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} id="restaurants" className="anchor">
      <section aria-labelledby="restaurants-title" className="flex flex-col justify-center overflow-hidden bg-espresso pt-24 pb-14 text-ivory lg:min-h-svh">
        <div className="mx-auto w-full max-w-[1400px] px-5 md:px-10">
          <p className="eyebrow">Our restaurants</p>
          <h2 id="restaurants-title" className="mt-4 font-display text-4xl sm:text-5xl">
            Serving tradition <em className="text-coral">across cities</em>
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-ivory/65">{copy.restaurantsText}</p>
        </div>
        <div className="mt-10 overflow-x-auto">
          <ul ref={track} className="flex w-max gap-5 px-5 md:px-10">
            {restaurants.map((r) => (
              <li key={r.id} className="group w-[72vw] shrink-0 sm:w-[340px] lg:w-[min(420px,52svh)]">
                <a href={`${SITE}/restaurant/golden-india-${r.id}/`} target="_blank" rel="noreferrer">
                  <span className="arch relative block aspect-[4/5] overflow-hidden">
                    <Image
                      src={`/photos/restaurants/${r.id}.webp`}
                      alt={`Golden India ${r.city}`}
                      fill
                      sizes="420px"
                      className="object-cover transition duration-1000 group-hover:scale-110"
                    />
                  </span>
                  <span className="mt-4 block font-display text-3xl group-hover:text-coral">{r.city} →</span>
                </a>
                <p className="mt-1 text-xs text-ivory/55">{r.address}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
