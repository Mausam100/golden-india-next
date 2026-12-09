"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";

const arches = [
  ["/site/chefs.png", "Two Golden India chefs", 288, 341],
  ["/site/curry-pot.png", "Curry in a copper pot", 288, 341],
  ["/site/alps-grindelwald.png", "The view in Grindelwald", 288, 341],
  ["/site/alps-wengen.png", "Mountains above Wengen", 288, 341],
];

const pillars = [
  ["Tradition", "Every spice, every recipe, rooted in India's rich culinary traditions."],
  ["Freshness", "Prepared fresh daily, our dishes balance flavour, colour and aroma."],
  ["Hospitality", "Modern interiors, warm service and a dining atmosphere you'll remember."],
];

export default function LegacySection() {
  const root = useRef(null);
  const video = useRef(null);

  // Play the film only while it is on screen, and never for reduced motion.
  useEffect(() => {
    const el = video.current;
    if (!window.matchMedia(MOTION).matches) return;
    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? el.play().catch(() => {}) : el.pause()), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        gsap.fromTo(
          ".film",
          { clipPath: "inset(12% 14% 12% 14% round 400px 400px 24px 24px)" },
          { clipPath: "inset(0% 0% 0% 0% round 0px 0px 0px 0px)", ease: "none", scrollTrigger: { trigger: ".film", start: "top 90%", end: "top 15%", scrub: true } },
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="story" className="anchor bg-plum text-ivory">
      <div className="film relative h-[70svh] min-h-[420px] overflow-hidden">
        <video
          ref={video}
          src="/site/hero.webm"
          muted
          loop
          playsInline
          controls
          preload="metadata"
          className="absolute inset-0 size-full object-cover"
          aria-label="Inside a Golden India dining room"
        />
        <div className="pointer-events-none absolute inset-0 grid place-items-center bg-espresso/45 px-5 text-center">
          <p data-reveal className="font-display text-4xl leading-tight sm:text-6xl">
            Golden flavours, <em className="text-gold">Indian essence</em>
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1400px] px-5 py-24 text-center md:px-10">
        <Image data-reveal src="/site/ornament.svg" alt="" width={214} height={33} className="mx-auto" />
        <h2 data-reveal className="mt-8 font-display text-4xl text-gold sm:text-5xl">
          About Golden Legacy
        </h2>
        <p data-reveal className="mx-auto mt-6 max-w-2xl leading-relaxed text-ivory/75">
          At Golden India, we bring the authentic taste of India to the breathtaking Swiss Alps. Since our beginning, our mission has been simple: serve traditional Indian flavours
          with a modern touch, crafted from the freshest ingredients and a passion for excellence.
        </p>

        <ul className="mt-16 grid grid-cols-2 gap-4 md:gap-8 lg:grid-cols-4">
          {arches.map(([src, alt, w, h], i) => (
            <li key={src} data-unveil className={i % 2 ? "lg:mt-14" : ""}>
              <Image src={src} alt={alt} width={w} height={h} className="h-auto w-full transition-transform duration-700 hover:-translate-y-2" />
            </li>
          ))}
        </ul>

        <ul className="mt-16 grid gap-8 text-left md:grid-cols-3">
          {pillars.map(([title, text]) => (
            <li key={title} data-reveal className="border-t border-gold/30 pt-5">
              <h3 className="font-display text-2xl text-gold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ivory/65">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
