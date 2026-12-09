import Image from "next/image";
import { BOOKING_URL, GIFT_URL, ORDER_URL, SITE } from "@/data/menu";

// One arch per way of enjoying Golden India. Each arch keeps its own jewel colour.
const services = [
  {
    title: "Dine in",
    text: "Book a table at any of our eight restaurants.",
    cta: "Reserve a table",
    href: "#visit",
    src: "/site/room.png",
    color: "#a8503a",
  },
  {
    title: "Order online",
    text: "Our curries, biryani and tandoor, ready to collect or deliver.",
    cta: "Order now",
    href: ORDER_URL,
    external: true,
    src: "/site/curry-pot.png",
    color: "#0e6b47",
  },
  {
    title: "Catering",
    text: "Weddings, celebrations and private gatherings with live stations.",
    cta: "Plan your event",
    href: "#catering",
    src: "/site/catering-wedding.webp",
    color: "#6e1322",
  },
  {
    title: "Special menus",
    text: "Curated menus that celebrate the heritage of Indian cuisine.",
    cta: "Explore",
    href: `${SITE}/special-menu/`,
    external: true,
    src: "/site/special-menus.webp",
    color: "#b9772a",
  },
  {
    title: "Gift vouchers",
    text: "Give a Golden India evening to someone you love.",
    cta: "Buy a voucher",
    href: GIFT_URL,
    external: true,
    src: "/site/team.webp",
    color: "#8a2f5c",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" aria-labelledby="services-title" className="anchor bg-espresso text-ivory">
      <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10">
        <div className="text-center">
          <p className="eyebrow justify-center">Ways to enjoy Golden India</p>
          <h2 id="services-title" data-reveal className="mt-4 font-display text-4xl sm:text-5xl">
            One kitchen, <em className="text-coral">many tables.</em>
          </h2>
        </div>
        <ul className="mt-14 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:grid-cols-5">
          {services.map((s, i) => (
            <li key={s.title} className={`group ${i % 2 ? "lg:mt-10" : ""}`}>
              <a href={s.href} {...(s.external ? { target: "_blank", rel: "noreferrer" } : {})} className="block">
                <span className="arch relative block aspect-[3/4] overflow-hidden p-2.5 transition-transform duration-500 group-hover:-translate-y-2" style={{ backgroundColor: s.color }}>
                  <span className="arch relative block size-full overflow-hidden border-gold/70">
                    <Image src={s.src} alt="" fill sizes="(min-width: 1024px) 18vw, 45vw" className="object-cover transition duration-1000 group-hover:scale-110" />
                  </span>
                </span>
                <span className="mt-5 block font-display text-2xl group-hover:text-coral">{s.title}</span>
              </a>
              <p className="mt-1 text-xs leading-relaxed text-ivory/60">{s.text}</p>
              <a
                href={s.href}
                {...(s.external ? { target: "_blank", rel: "noreferrer" } : {})}
                className="mt-3 inline-block text-[11px] tracking-[0.18em] text-gold uppercase underline-offset-4 hover:underline"
              >
                {s.cta} →
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-12 text-center text-xs text-ivory/45">
          Prefer to book by city? <a href={BOOKING_URL} target="_blank" rel="noreferrer" className="underline hover:text-blush">See all locations</a>
        </p>
      </div>
    </section>
  );
}
