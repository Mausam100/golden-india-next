"use client";

import Lenis from "lenis";
import { gsap, MOTION, ScrollTrigger, useGSAP } from "@/lib/gsap";

// Lenis driven by GSAP's ticker, plus the page-wide scroll effects:
// [data-reveal] rises in, [data-unveil] wipes open, [data-speed] drifts with scroll.
export default function SmoothScroll() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      const lenis = new Lenis({ lerp: 0.09, anchors: true });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      gsap.utils.toArray("[data-reveal]").forEach((el) => {
        gsap.from(el, { y: 50, autoAlpha: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } });
      });
      gsap.utils.toArray("[data-unveil]").forEach((el, i) => {
        gsap.from(el, { clipPath: "inset(100% 0% 0% 0%)", duration: 1.3, delay: (i % 3) * 0.12, ease: "power4.inOut", scrollTrigger: { trigger: el, start: "top 85%" } });
      });
      gsap.utils.toArray("[data-speed]").forEach((el) => {
        const speed = Number(el.dataset.speed);
        gsap.fromTo(
          el,
          { y: 120 * speed, rotation: -25 * speed },
          { y: -120 * speed, rotation: 25 * speed, ease: "none", scrollTrigger: { trigger: el.closest("section, footer"), start: "top bottom", end: "bottom top", scrub: 1 } },
        );
      });

      return () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });
  });
  return null;
}
