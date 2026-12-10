"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { dishById, fullName } from "@/data/menu";
import { gsap, useGSAP } from "@/lib/gsap";
import { useTable } from "@/components/TableContext";
import { Ingredient } from "./Art";
import Sun from "./Sun";
import { stages } from "./data";

const n = stages.length;
const STEP = 360 / n;
const pad = (v) => String(v).padStart(2, "0");

// Five places where the selected dish's ingredients float. They fly out of the plate.
const slots = [
  { pos: "left-[1%] top-[-4%] w-[15%] lg:left-[4%] lg:top-[-6%] lg:w-[10%]", rot: -18 },
  { pos: "left-[44%] top-[-8%] w-[8%] lg:left-[24%] lg:top-[10%] lg:w-[6%]", rot: 20 },
  { pos: "right-[1%] top-[0%] w-[15%] lg:right-[1%] lg:top-[5%] lg:w-[13%]", rot: 14 },
  { pos: "left-[6%] top-[66%] w-[11%] lg:left-[20%] lg:top-[70%] lg:w-[8%]", rot: -22 },
  { pos: "left-[80%] top-[64%] w-[11%] lg:left-[73%] lg:top-[66%] lg:w-[9%]", rot: 30 },
];

export default function V2Hero() {
  const [view, setView] = useState(0); // what the text, arch, word and ingredients show
  const [active, setActive] = useState(0); // which pill is lit (changes at once)
  const [paused, setPaused] = useState(false);
  const [dragOn, setDragOn] = useState(true);
  const { change, qty } = useTable();
  const root = useRef(null);
  const stage = useRef(null);
  const disc = useRef(null); // the SVG group that holds the carved ring
  const plates = useRef([]);
  const rot = useRef({ v: 0 }); // table angle in degrees; going down = anticlockwise
  const cur = useRef(0);
  const run = useRef(null);
  const goRef = useRef(null);

  // Place every plate on the orbit ellipse. Front is 90deg; plates further back are smaller and dimmer.
  const render = () => {
    const r = rot.current.v;
    plates.current.forEach((el, i) => {
      if (!el) return;
      // The table ring turns anticlockwise (r goes down); the bowls orbit the other way, clockwise.
      const a = ((90 - i * STEP - r) * Math.PI) / 180;
      const sy = Math.sin(a);
      const depth = (sy + 1) / 2;
      const s = 0.45 + 0.55 * Math.pow(depth, 2.4);
      const big = window.matchMedia("(min-width: 1024px)").matches;
      el.style.left = `${50 + (big ? 23 : 24) * Math.cos(a)}%`;
      el.style.top = `${(big ? 66 : 60) + (big ? 9 : 11) * sy}%`;
      el.style.width = `${(big ? 30 : 38) * s}%`;
      el.style.opacity = String(Math.min(1, Math.max(0, (sy + 0.75) / 0.5)));
      el.style.zIndex = String(10 + Math.round(sy * 10));
      el.style.filter = `brightness(${0.5 + 0.5 * Math.min(1, depth * 1.7)})`;
    });
    if (disc.current) disc.current.setAttribute("transform", `rotate(${r})`);
  };

  const { contextSafe } = useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      [...q(".v2h-static"), ...q(".v2h-ing")].forEach((el) => gsap.set(el, { rotation: Number(el.dataset.rot) }));
      render();
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.from([...q(".v2h-static"), ...q(".v2h-ing")], { scale: 0, rotation: "-=140", duration: 1.1, stagger: 0.06, delay: 0.25, ease: "back.out(1.3)" });
        gsap.from(".v2h-word", { autoAlpha: 0, scale: 0.8, duration: 1, delay: 0.2, ease: "back.out(1.4)" });
      }
    },
    { scope: root },
  );

  // The move reads refs only when called from a click or timer, never while rendering.
  // dir -1 turns the table anticlockwise (default). dir 1 turns it back clockwise.
  // eslint-disable-next-line react-hooks/refs
  const go = contextSafe((target, dir = -1) => {
    const steps = dir < 0 ? (target - cur.current + n) % n : (cur.current - target + n) % n;
    if (!steps) return;
    const turn = dir < 0 ? -steps * STEP : steps * STEP;
    run.current?.progress(1); // finish the previous move first
    cur.current = target;
    setActive(target);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      rot.current.v += turn;
      render();
      flushSync(() => setView(target));
      return;
    }

    const q = gsap.utils.selector(root);
    const sts = q(".v2h-static");
    const ing = q(".v2h-ing");
    const sr = stage.current.getBoundingClientRect();
    const cx = sr.left + sr.width / 2;
    const cy = sr.top + sr.height / 2;
    const base = (el) => Number(el.dataset.rot);
    // How far to push something so it ends up off the stage, away from the centre.
    const away = (el) => {
      const r = el.getBoundingClientRect();
      return [(r.left + r.width / 2 - cx) * 1.7, (r.top + r.height / 2 - cy) * 1.7];
    };

    const t = gsap.timeline();
    run.current = t;
    // The table turns anticlockwise the whole time.
    t.to(rot.current, { v: rot.current.v + turn, duration: 1.5, ease: "power3.inOut", onUpdate: render }, 0);
    // Old decorations and ingredients shrink to nothing and fly outside the screen.
    t.to(sts, { scale: 0, rotation: "+=220", x: (i, el) => away(el)[0], y: (i, el) => away(el)[1], duration: 0.55, ease: "power2.in", stagger: 0.03 }, 0);
    t.to(ing, { scale: 0, rotation: "-=160", x: (i, el) => away(el)[0], y: (i, el) => away(el)[1], duration: 0.5, ease: "power2.in", stagger: 0.03 }, 0);
    t.to(".v2h-text", { autoAlpha: 0, y: -16, duration: 0.35 }, 0);
    t.to(".v2h-word", { autoAlpha: 0, scale: 1.25, duration: 0.4, ease: "power2.in" }, 0);

    // Halfway: swap text, word, arch colour and ingredient pictures.
    t.add(() => flushSync(() => setView(target)), 0.6);

    // New ingredients start inside the front plate...
    t.add(() => {
      const fx = sr.left + sr.width * 0.5;
      const fy = sr.top + sr.height * 0.72;
      gsap.set(ing, { x: 0, y: 0, scale: 0, rotation: -90 });
      ing.forEach((el) => {
        const r = el.getBoundingClientRect();
        gsap.set(el, { x: fx - (r.left + r.width / 2), y: fy - (r.top + r.height / 2) });
      });
      // ...and the decorations come back from outside, spinning the other way.
      gsap.set(sts, { rotation: (i, el) => base(el) - 220 });
    }, 0.61);

    // ...then they fly out to their places with a spin.
    t.to(ing, { x: 0, y: 0, scale: 1, rotation: (i, el) => base(el), duration: 1, ease: "back.out(1.3)", stagger: 0.08 }, 0.65);
    t.to(sts, { x: 0, y: 0, scale: 1, rotation: (i, el) => base(el), duration: 0.9, ease: "back.out(1.2)", stagger: 0.04 }, 0.65);
    t.fromTo(".v2h-text", { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.08, immediateRender: false }, 0.7);
    t.fromTo(".v2h-word", { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, duration: 0.8, ease: "back.out(1.4)", immediateRender: false }, 0.7);
  });
  useEffect(() => {
    goRef.current = go;
  });

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => goRef.current((cur.current + 1) % n), 7000);
    return () => clearInterval(t);
  }, [paused]);

  const pick = (i, dir = -1) => {
    setPaused(true);
    go(i, dir);
  };

  // Drag sideways across the stage to turn the thaal.
  const dragFrom = useRef(null);
  const onUp = (e) => {
    const from = dragFrom.current;
    dragFrom.current = null;
    if (from === null || !dragOn) return;
    const dx = e.clientX - from;
    if (Math.abs(dx) < 50) return;
    if (dx < 0) pick((cur.current + 1) % n);
    else pick((cur.current + n - 1) % n, 1);
  };

  const s = stages[view];
  const dish = dishById(s.id);

  return (
    <section ref={root} id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden transition-[background-color] duration-[900ms]" style={{ backgroundColor: `color-mix(in srgb, ${s.color} 64%, #0b0706)` }}>
      <div className="relative mx-auto w-full max-w-[1700px] flex flex-1 flex-col px-5 pt-24 pb-8 md:px-10 lg:block lg:pt-20">
        <div
          ref={stage}
          className="relative mx-auto mt-4 aspect-[1.2/1] w-full [container-type:inline-size] max-lg:order-1 max-lg:max-w-[560px] lg:aspect-[1.8/1] lg:max-w-[min(78vw,calc((100svh-190px)*1.8))]"
          onPointerEnter={() => setPaused(true)}
          onPointerDown={(e) => (dragFrom.current = e.clientX)}
          onPointerUp={onUp}
        >
          <Sun color={s.color} className="absolute top-[4%] left-[10%] z-[1] w-[80%] lg:top-[2%] lg:left-[25%] lg:w-[50%]" />
          <p
            className="v2h-word v2-title pointer-events-none absolute top-[-1%] left-0 z-[2] w-full text-center leading-[0.95] tracking-tight text-white uppercase [--w:min(30cqw,calc(170cqw/var(--len)))] lg:top-[-2%] lg:[--w:min(24cqw,calc(135cqw/var(--len)))] [text-shadow:0_8px_30px_#0005]"
            style={{ fontSize: "var(--w)", "--len": s.word.length, transform: "scaleX(0.82)" }}
          >
            {s.word}
          </p>

          {/* The thaal: a flat SVG drawn in perspective (a squashed circle). The carved ring turns anticlockwise. */}
          <svg viewBox="0 0 1000 540" preserveAspectRatio="none" className="absolute inset-x-0 top-[71%] z-[3] w-full -translate-y-1/2 lg:inset-x-[3%] lg:top-[73%] lg:h-[54%] lg:w-[94%]" aria-hidden="true">
            <defs>
              <radialGradient id="thaalTop" cx="50%" cy="45%" r="62%">
                <stop offset="0" stopColor="#e39a42" />
                <stop offset="0.6" stopColor="#c27426" />
                <stop offset="1" stopColor="#8a4a14" />
              </radialGradient>
              <linearGradient id="thaalRim" x1="0" x2="1">
                <stop offset="0" stopColor="#6e3a10" />
                <stop offset="0.5" stopColor="#f0b25a" />
                <stop offset="1" stopColor="#6e3a10" />
              </linearGradient>
              <clipPath id="thaalClip">
                <circle r="480" />
              </clipPath>
            </defs>
            <ellipse cx="500" cy="318" rx="498" ry="214" fill="#1f0d04" />
            <ellipse cx="500" cy="296" rx="498" ry="214" fill="#4a2208" />
            <ellipse cx="500" cy="272" rx="498" ry="214" fill="url(#thaalRim)" />
            <g transform="translate(500 270) scale(1 0.4)">
              <circle r="488" fill="url(#thaalTop)" />
              <g clipPath="url(#thaalClip)">
                <g ref={disc}>
                <circle cx="0" cy="22" r="40" fill="none" stroke="#f2b866" strokeOpacity="0.22" strokeWidth="5" />
                <circle cx="28" cy="-15" r="60" fill="none" stroke="#5a2a0a" strokeOpacity="0.3" strokeWidth="9" />
                <circle cx="-7" cy="-2" r="80" fill="none" stroke="#5a2a0a" strokeOpacity="0.3" strokeWidth="3" />
                <circle cx="-26" cy="18" r="100" fill="none" stroke="#f2b866" strokeOpacity="0.22" strokeWidth="12" />
                <circle cx="14" cy="-21" r="120" fill="none" stroke="#5a2a0a" strokeOpacity="0.3" strokeWidth="6" />
                <circle cx="22" cy="11" r="140" fill="none" stroke="#5a2a0a" strokeOpacity="0.3" strokeWidth="5" />
                <circle cx="-20" cy="7" r="160" fill="none" stroke="#f2b866" strokeOpacity="0.22" strokeWidth="9" />
                <circle cx="-17" cy="-20" r="180" fill="none" stroke="#5a2a0a" strokeOpacity="0.3" strokeWidth="3" />
                <circle cx="24" cy="20" r="200" fill="none" stroke="#5a2a0a" strokeOpacity="0.3" strokeWidth="12" />
                <circle cx="11" cy="-6" r="220" fill="none" stroke="#f2b866" strokeOpacity="0.22" strokeWidth="6" />
                <circle cx="-27" cy="-12" r="240" fill="none" stroke="#5a2a0a" strokeOpacity="0.3" strokeWidth="5" />
                <circle cx="-4" cy="22" r="260" fill="none" stroke="#5a2a0a" strokeOpacity="0.3" strokeWidth="9" />
                <circle cx="28" cy="-17" r="280" fill="none" stroke="#f2b866" strokeOpacity="0.22" strokeWidth="3" />
                <circle cx="-3" cy="1" r="300" fill="none" stroke="#5a2a0a" strokeOpacity="0.3" strokeWidth="12" />
                <circle cx="-27" cy="16" r="320" fill="none" stroke="#5a2a0a" strokeOpacity="0.3" strokeWidth="6" />
                <circle cx="10" cy="-22" r="340" fill="none" stroke="#f2b866" strokeOpacity="0.22" strokeWidth="5" />
                <circle cx="25" cy="14" r="360" fill="none" stroke="#5a2a0a" strokeOpacity="0.3" strokeWidth="9" />
                <circle cx="-16" cy="4" r="380" fill="none" stroke="#5a2a0a" strokeOpacity="0.3" strokeWidth="3" />
                <circle cx="-20" cy="-19" r="400" fill="none" stroke="#f2b866" strokeOpacity="0.22" strokeWidth="12" />
                <circle cx="22" cy="21" r="420" fill="none" stroke="#5a2a0a" strokeOpacity="0.3" strokeWidth="6" />
                <circle cx="15" cy="-10" r="440" fill="none" stroke="#5a2a0a" strokeOpacity="0.3" strokeWidth="5" />
                <circle cx="-25" cy="-8" r="460" fill="none" stroke="#f2b866" strokeOpacity="0.22" strokeWidth="9" />
                </g>
              </g>
              <circle r="480" fill="none" stroke="#5a2a0a" strokeOpacity="0.55" strokeWidth="6" />
            </g>
          </svg>

          {stages.map((st, i) => {
            const d = dishById(st.id);
            return (
              <button
                key={st.id}
                ref={(el) => (plates.current[i] = el)}
                type="button"
                onClick={() => pick(i)}
                aria-label={`Show ${fullName(d)}`}
                className="absolute block"
                style={{ transform: "translate(-50%,-50%) scaleY(0.88)" }}
              >
                <span className="relative block aspect-square rounded-full bg-[conic-gradient(from_200deg,#6b4518,#f3d68e,#a87430,#fbe7b0,#6b4518,#e9c477,#8a5a1e,#f3d68e,#6b4518)] p-[5%] shadow-[0_20px_18px_#000c]">
                  <span className="block size-full overflow-hidden rounded-full bg-[#2a0a10] shadow-[inset_0_8px_16px_#000d,inset_0_0_0_2px_#6b451899]">
                    <img src={d.image} alt="" draggable={false} className="size-full scale-[1.28] object-cover" />
                  </span>
                  <span className="pointer-events-none absolute inset-[5%] rounded-full bg-[radial-gradient(ellipse_at_30%_20%,#fff4,transparent_45%)]" />
                </span>
              </button>
            );
          })}

          {slots.map((slot, i) => (
            <div key={i} data-rot={slot.rot} className={`v2h-ing pointer-events-none absolute z-[41] ${slot.pos}`}>
              <div className="v2-float" style={{ "--r": "0deg", animationDelay: `${i * 0.9}s` }}>
                <Ingredient type={s.bits[i]} />
              </div>
            </div>
          ))}
        </div>

        {/* Left: copy and buttons */}
        <div className="relative z-10 mt-6 max-lg:order-3 lg:absolute lg:top-[24%] lg:left-[3%] lg:mt-0 lg:w-[19%]">
          <p className="v2h-text v2-mono flex items-center gap-3 text-white/85">
            <span>{pad(view + 1)}</span>
            <span className="h-px w-14 bg-white/60" />
            <span className="leading-snug">Golden flavours · Indian essence</span>
          </p>
          <h1 className="v2h-text v2-display mt-5 text-4xl leading-[1.02] font-bold tracking-tight text-white lg:text-[2.3rem] xl:text-[2.9rem]">{s.hook}</h1>
          <p className="v2h-text mt-4 max-w-sm text-sm leading-relaxed text-white/85 lg:text-[15px]">
            {fullName(dish)}. {dish.note}
          </p>
          <div className="mt-6 flex flex-wrap gap-3 lg:flex-col lg:items-start">
            <a href="#reserve" className="v2-btn-white">
              Book a table
            </a>
            <button type="button" onClick={() => change(dish.id, 1)} className="v2-btn-outline">
              Add to thaal{qty[dish.id] ? ` · ${qty[dish.id]}` : ""}
            </button>
          </div>
          <p className="v2h-text v2-mono mt-5 text-[0.62rem] leading-relaxed text-white/70">
            {s.tag} · CHF {dish.price}
          </p>
        </div>

        {/* Right: price and ingredients */}
        <div className="v2h-text relative z-10 mt-8 grid grid-cols-2 items-start gap-6 max-lg:order-4 lg:absolute lg:top-[40%] lg:right-[3%] lg:mt-0 lg:block lg:w-[16%]">
          <p className="v2-title flex items-start gap-1 text-6xl leading-none text-white lg:text-[4.2rem]">
            <span className="v2-mono mt-2 !text-[0.8rem] !tracking-normal">CHF</span>
            {dish.price}
          </p>
          <div>
          <p className="v2-mono text-[0.62rem] text-white/70 lg:mt-6">Ingredients</p>
          <ul className="mt-3 space-y-3">
            {dish.ingredients.map((x) => (
              <li key={x} className="flex items-center gap-3 text-[13px] font-semibold text-white">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/15">
                  <Ingredient type={x.toLowerCase()} className="size-6 !drop-shadow-none" />
                </span>
                {x}
              </li>
            ))}
          </ul>
          </div>
        </div>

        {/* Bottom: numbered tabs, arrows, drag switch */}
        <div className="relative z-10 mt-5 max-lg:order-2 lg:mt-0 lg:-translate-y-2">
          <div className="mx-auto flex max-w-[640px] items-start gap-3 overflow-x-auto pb-1 [scrollbar-width:none] sm:gap-4 [&::-webkit-scrollbar]:hidden">
            {stages.map((st, k) => (
              <button key={st.id} type="button" onClick={() => pick(k)} aria-current={k === active} className="group min-w-[72px] flex-1 text-left">
                <span className={`block h-[3px] rounded-full transition ${k === active ? "bg-white" : "bg-white/30 group-hover:bg-white/60"}`} />
                <span className="v2-mono mt-2 block text-[0.6rem] text-white/60">{pad(k + 1)}</span>
                <span className={`v2-mono block !font-bold ${k === active ? "text-white" : "text-white/60"}`}>{st.word}</span>
              </button>
            ))}
          </div>
          <label className="v2-mono mt-6 flex w-max max-lg:hidden items-center gap-3 text-[0.62rem] text-white/85 lg:absolute lg:bottom-1 lg:left-[3%] lg:mt-0">
            <button type="button" role="switch" aria-checked={dragOn} aria-label="Drag to turn the thaal" onClick={() => setDragOn(!dragOn)} className="v2-switch" />
            Drag to turn the thaal
          </label>
          <div className="mt-4 flex items-center justify-center gap-2 lg:absolute lg:right-[3%] lg:bottom-0 lg:mt-0">
            <button type="button" onClick={() => pick((active + n - 1) % n, 1)} aria-label="Previous dish" className="grid size-11 place-items-center rounded-full border border-white/70 text-white transition hover:bg-white hover:text-[#1a100c]">
              ←
            </button>
            <button type="button" onClick={() => pick((active + 1) % n)} aria-label="Next dish" className="grid size-11 place-items-center rounded-full bg-white text-[#1a100c] transition hover:bg-white/80">
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
