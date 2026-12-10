import Image from "next/image";
import credits from "@/data/credits.json";
import { BOOKING_URL, copy, GIFT_URL, HOURS, ORDER_URL, restaurants, SITE } from "@/data/menu";

const links = [
  ["Order online", ORDER_URL],
  ["Book a table", BOOKING_URL],
  ["Gift voucher", GIFT_URL],
  ["Special menu", `${SITE}/special-menu/`],
  ["Catering", `${SITE}/catering/`],
  ["About Golden India", `${SITE}/about-us/`],
  ["Contact us", `${SITE}/contact-us/`],
  ["Jobs", `${SITE}/jobs/`],
  ["Expansion", `${SITE}/expansion/`],
  ["All restaurants", `${SITE}/our-restaurants/`],
  ["Impressum", `${SITE}/wp-content/uploads/2026/04/Impressum_GoldenIndia.pdf`],
  ["Datenschutz", `${SITE}/wp-content/uploads/2026/04/PrivacyPolicy_GoldenIndia.pdf`],
  ["AGBs", `${SITE}/wp-content/uploads/2026/04/AGB-GoldenIndia.pdf`],
];

export default function Footer() {
  return (
    <footer className="overflow-hidden border-t border-ivory/10 bg-espresso text-ivory">
      <div className="mx-auto max-w-[1400px] px-5 pt-14 md:px-10">
        <div className="mb-14 border-b border-ivory/10 pb-14 text-center">
          <p className="eyebrow justify-center">Contact us</p>
          <h2 className="mt-4 font-display text-4xl text-gold sm:text-5xl">{copy.contactTitle}</h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-ivory/65">{copy.contactText}</p>
          <a href={`${SITE}/contact-us/`} target="_blank" rel="noreferrer" className="btn mt-6 inline-block bg-cream text-ink hover:bg-blush">
            Send us a message
          </a>
        </div>
        <Image src="/site/logo.svg" alt="Golden India" width={150} height={47} className="mx-auto mb-12 h-auto w-48" />
        <ul className="grid gap-6 text-sm sm:grid-cols-2 lg:grid-cols-4">
          {restaurants.map((r) => (
            <li key={r.city}>
              <p className="font-display text-xl text-blush">{r.city}</p>
              <p className="text-ivory/60">{r.address}</p>
              <a href={`tel:${r.phone.replace(/\s/g, "")}`} className="hover:text-blush">
                {r.phone}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-center text-xs tracking-[0.18em] text-ivory/60 uppercase">
          Open {HOURS.days} · Lunch {HOURS.lunch} · Dinner {HOURS.dinner}
        </p>
        <nav aria-label="Footer" className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t border-ivory/10 pt-6">
          {links.map(([label, href]) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" className="text-[10px] tracking-[0.2em] uppercase opacity-70 hover:text-blush hover:opacity-100">
              {label}
            </a>
          ))}
        </nav>
        <details className="mt-6 text-xs text-ivory/55">
          <summary className="cursor-pointer">Photo credits</summary>
          <p className="mt-3">Drink photos are illustrative, from Wikimedia Commons, and cropped to fit. Licence terms are linked from each file page.</p>
          <ul className="mt-2 grid gap-1 sm:grid-cols-2">
            {credits.map((c) => (
              <li key={c.id}>
                <a href={c.page} target="_blank" rel="noreferrer" className="underline hover:text-blush">
                  {c.title}
                </a>
                {` · ${c.author} · ${c.license}`}
              </li>
            ))}
          </ul>
        </details>
        <p aria-hidden="true" data-reveal className="mt-8 -mb-[0.22em] text-center font-display text-[11.5vw] leading-none whitespace-nowrap uppercase min-[1400px]:text-[10.5rem]">
          Golden India
        </p>
        <p className="pb-6 text-center text-[10px] text-ivory/45">© Copyright 2026 Golden India. All rights reserved.</p>
      </div>
    </footer>
  );
}
