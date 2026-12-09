"use client";

import { useRef, useState } from "react";
import { dishById, fullName, heroIds, ORDER_URL } from "@/data/menu";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";
import DishArt, { Garnish, RingText } from "./DishArt";
import { useTable } from "./TableContext";

const n = heroIds.length;
const step = 360 / n;
const garnishes = ["leaf", "orange", "chilli", "lemon", "leaf", "orange", "chilli", "lemon"];
const pad = (v) => String(v).padStart(2, "0");

export default function HeroShowcase() {
  // `turn` is unbounded so the table always rotates the short way round.
  const [turn, setTurn] = useState(0);
  const active = ((turn % n) + n) % n;
  const dish = dishById(heroIds[active]);
  const { change, qty } = useTable();
  const root = useRef(null);
  const spinner = useRef(null);
  const dragFrom = useRef(null);

  const goTo = (i) => {
    let diff = (i - active + n) % n;
    if (diff > n / 2) diff -= n;
    setTurn(turn + diff);
  };

  // Opening move: the whole table spins in small, then the camera pushes in.
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        gsap
          .timeline({ defaults: { ease: "power3.inOut" } })
          .from(".hero-camera", { scale: 0.5, xPercent: -8, yPercent: -20, duration: 2.1 }, 0.15)
          .from(".hero-intro", { rotation: -140, duration: 2.3, ease: "power3.out" }, 0)
          .from(".hero-plate", { scale: 0, duration: 0.8, stagger: 0.07, ease: "back.out(1.5)" }, 0.1)
          .from(".hero-fade", { y: 30, autoAlpha: 0, duration: 0.8, stagger: 0.1, ease: "power3.out" }, 1);

        gsap.to(".hero-scroll", { rotation: 55, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 1 } });
      });
    },
    { scope: root },
  );

  useGSAP(
    () => {
      const duration = window.matchMedia(MOTION).matches ? 1.3 : 0;
      gsap.to(spinner.current, { rotation: -turn * step, duration, ease: "power4.inOut", overwrite: true });
      gsap.to(".hero-plate-art", { scale: (i) => (i === active ? 1.16 : 0.92), duration: duration * 0.75, ease: "power3.out", overwrite: true });
    },
    { scope: root, dependencies: [turn] },
  );

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        gsap.fromTo(".hero-line", { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.09, ease: "power4.out" });
        gsap.fromTo(".hero-note", { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, delay: 0.15 });
      });
    },
    { scope: root, dependencies: [dish.id], revertOnUpdate: true },
  );

  // Swipe or drag sideways across the table to turn it.
  const onPointerUp = (e) => {
    const dx = e.clientX - (dragFrom.current ?? e.clientX);
    dragFrom.current = null;
    if (Math.abs(dx) > 60) setTurn(turn + (dx < 0 ? 1 : -1));
  };

  return (
    <section ref={root} id="top" className="hero relative overflow-hidden bg-espresso text-ivory">
      <div className="pointer-events-none relative z-10 mx-auto flex h-full max-w-[1500px] items-start px-5 pt-12 md:px-12 lg:pt-[12vh]">
        <div className="pointer-events-auto w-full max-w-md lg:max-w-[min(30rem,36vw)]">
          <p className="hero-fade eyebrow">Indian restaurants · Switzerland</p>
          <h1 className="hero-fade mt-4 font-display text-5xl leading-[1.04] sm:text-6xl">
            Golden flavours, <em className="text-coral">Indian essence</em>
          </h1>
          <p className="hero-fade mt-4 max-w-sm text-sm leading-relaxed text-ivory/65">
            Eight restaurants from Zürich to the Alps, serving tandoor, curry and biryani the way they are made in India.
          </p>
          <div className="hero-fade mt-6 flex flex-wrap gap-3">
            <a href={ORDER_URL} target="_blank" rel="noreferrer" className="btn bg-cream text-ink hover:bg-blush">
              Order online
            </a>
            <a href="#visit" className="btn border border-cream/30 hover:border-blush hover:text-blush">
              Reserve table
            </a>
          </div>

          <div aria-live="polite" className="hero-fade mt-8 max-w-sm border-t border-ivory/15 pt-5">
            <p className="flex items-center gap-3 text-[10px] tracking-[0.24em] text-muted uppercase">
              <span>
                <span className="text-ivory">{pad(active + 1)}</span> / {pad(n)}
              </span>
              <span className="h-px w-6 bg-coral" /> Signature plate
            </p>
            <p className="mt-2 min-h-[3.5rem] font-display text-2xl leading-tight">
              <span className="block overflow-hidden pb-0.5">
                <span className="hero-line block">{dish.name}</span>
              </span>
              <em className="block overflow-hidden text-coral">
                <span className="hero-line block">{dish.accent}</span>
              </em>
            </p>
            <div className="mt-2 flex items-center gap-4">
              <span className="font-display text-xl">CHF {dish.price}</span>
              <button type="button" onClick={() => change(dish.id, 1)} className="text-[11px] tracking-[0.18em] text-gold uppercase underline-offset-4 hover:underline">
                Add to table{qty[dish.id] ? ` · ${qty[dish.id]}` : ""} →
              </button>
            </div>
          </div>
          <div className="hero-fade mt-4 flex items-center gap-3">
            <button type="button" onClick={() => setTurn(turn - 1)} aria-label="Previous dish" className="round-btn">
              ←
            </button>
            <div className="flex">
              {heroIds.map((id, i) => (
                <button key={id} type="button" onClick={() => goTo(i)} aria-label={`Show ${fullName(dishById(id))}`} aria-current={i === active} className="px-0.5 py-3">
                  <span className={`block h-0.5 transition-all duration-500 ${i === active ? "w-8 bg-coral" : "w-3 bg-ivory/25"}`} />
                </button>
              ))}
            </div>
            <button type="button" onClick={() => setTurn(turn + 1)} aria-label="Next dish" className="round-btn">
              →
            </button>
          </div>
        </div>
      </div>

      <div className="hero-table touch-pan-y select-none" onPointerDown={(e) => (dragFrom.current = e.clientX)} onPointerUp={onPointerUp}>
        <div className="hero-camera absolute inset-0">
          <div className="linen-table absolute inset-0 rounded-full" />
          <div className="hero-rest absolute inset-0">
            <div className="hero-intro absolute inset-0">
              <div className="hero-scroll absolute inset-0">
                <div ref={spinner} className="absolute inset-0">
                  <RingText text="GOLDEN INDIA · OPEN KITCHEN · SWITZERLAND ·" className="absolute inset-[30%] text-ink/30" />
                  {heroIds.map((id, i) => (
                    <div key={id} className="pointer-events-none absolute inset-0" style={{ transform: `rotate(${i * step}deg)` }}>
                      <button
                        type="button"
                        draggable={false}
                        onClick={() => goTo(i)}
                        aria-label={`Feature ${fullName(dishById(id))}`}
                        className="hero-plate pointer-events-auto absolute top-[4.5%] left-[38.5%] w-[23%] rounded-full"
                      >
                        <DishArt dish={dishById(id)} className="hero-plate-art w-full" loading="eager" />
                      </button>
                      <div className="absolute inset-0" style={{ transform: `rotate(${step / 2}deg)` }}>
                        <Garnish type={garnishes[i]} className="absolute top-[23%] left-[47.75%] w-[4.5%]" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
