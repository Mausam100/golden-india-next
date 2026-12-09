"use client";

import { useRef, useState } from "react";
import { dishById, dishes, fullName, ingredients } from "@/data/menu";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";
import DishArt, { Garnish } from "./DishArt";
import { useTable } from "./TableContext";

const metrics = [
  [8, "Restaurants in Switzerland"],
  [7, "Days a week in Zürich"],
  [2, "Services: lunch and dinner"],
];

const words = (text, accent) =>
  text.split(" ").map((w, i) => (
    <span key={`${w}${i}`} className={`word ${accent ? "text-rust italic" : ""}`}>
      {w}{" "}
    </span>
  ));

export default function OpenKitchenSection() {
  const [picked, setPicked] = useState(null);
  const { change, qty } = useTable();
  const root = useRef(null);
  const matches = picked ? dishes.filter((d) => d.ingredients.includes(picked)) : [];

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        // Headline words light up as you scroll through them.
        gsap.fromTo(
          ".word",
          { opacity: 0.12 },
          { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: ".headline", start: "top 85%", end: "bottom 45%", scrub: true } },
        );
        gsap.utils.toArray(".metric").forEach((el) => {
          gsap.from(el, { textContent: 0, duration: 1.6, ease: "power2.out", snap: { textContent: 1 }, scrollTrigger: { trigger: el, start: "top 90%" } });
        });
      });
    },
    { scope: root },
  );

  useGSAP(
    () => {
      if (!picked) return;
      gsap.matchMedia().add(MOTION, () => {
        gsap.from(".match", { y: 30, autoAlpha: 0, stagger: 0.06, duration: 0.6, ease: "power3.out" });
      });
    },
    { scope: root, dependencies: [picked], revertOnUpdate: true },
  );

  return (
    <section ref={root} id="kitchen" className="anchor linen-paper relative overflow-hidden text-ink">
      <div data-speed="1" className="pointer-events-none absolute top-14 right-[5%] hidden w-48 md:block">
        <DishArt dish={dishById("samosa")} />
      </div>
      <div data-speed="1.8" className="pointer-events-none absolute top-80 right-[24%] hidden w-16 lg:block">
        <Garnish type="leaf" />
      </div>
      <div data-speed="-1.2" className="pointer-events-none absolute top-8 right-[2%] w-12 md:top-64 md:w-20">
        <Garnish type="lemon" />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-36">
        <p className="eyebrow">The kitchen</p>
        <h2 className="headline mt-6 max-w-3xl font-display text-4xl leading-tight sm:text-6xl">
          {words("One kitchen, open on")}
          {words("all sides.", true)}
          {words("You watch your dinner being")}
          {words("made.", true)}
        </h2>

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <p data-reveal className="max-w-md leading-relaxed text-ink/70">
            From fragrant curries and sizzling tandoori to rich biryanis and freshly baked naan, every dish is made to honour India&apos;s rich culinary heritage while catering to
            the tastes of our diverse guests.
          </p>
          <dl className="grid grid-cols-3 gap-4">
            {metrics.map(([value, label]) => (
              <div key={label} className="flex flex-col border-l border-ink/15 pl-4">
                <dt className="order-2 mt-2 text-[10px] leading-snug tracking-[0.16em] text-muted uppercase">{label}</dt>
                <dd className="metric font-display text-5xl sm:text-6xl">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-16 border-t border-ink/10 pt-8">
          <p className="eyebrow">Follow an ingredient</p>
          <div data-reveal className="mt-5 flex flex-wrap gap-3">
            {ingredients.map((ing) => {
              const on = picked === ing.name;
              return (
                <button
                  key={ing.name}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setPicked(on ? null : ing.name)}
                  className={`flex items-center gap-3 rounded-full border py-2 pr-5 pl-2 text-left transition ${on ? "border-ink bg-ink text-ivory" : "border-ink/15 hover:-translate-y-0.5 hover:border-rust"}`}
                >
                  <span className="size-9 rounded-full shadow-inner" style={{ background: `radial-gradient(circle at 35% 30%, #ffffffaa, ${ing.color} 55%)` }} />
                  <span>
                    <span className="block font-display text-lg leading-none">{ing.name}</span>
                    <span className="text-[10px] tracking-wider uppercase opacity-60">{ing.sub}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div aria-live="polite">
            {picked ? (
              <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {matches.map((d) => (
                  <li key={`${picked}${d.id}`} className="match flex items-center gap-4 rounded-2xl bg-white/60 p-4">
                    <DishArt dish={d} className="w-20 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-xl leading-tight">{fullName(d)}</p>
                      <p className="text-xs text-muted">
                        CHF {d.price}
                        {qty[d.id] ? ` · ${qty[d.id]} on your table` : ""}
                      </p>
                    </div>
                    <button type="button" onClick={() => change(d.id, 1)} aria-label={`Add ${fullName(d)}`} className="round-btn shrink-0">
                      +
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-6 text-sm text-muted">Pick one to see the dishes it ends up in.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
