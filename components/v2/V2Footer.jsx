import Image from "next/image";
import { BOOKING_URL, copy, GIFT_URL, HOURS, ORDER_URL, restaurants, SITE } from "@/data/menu";

// Footer columns as on the live site: Golden Experience, Quick Links, Legal.
const columns = [
  [
    "Golden Experience",
    [
      ["Order online", ORDER_URL],
      ["Book a table", BOOKING_URL],
      ["Gift voucher", GIFT_URL],
    ],
  ],
  [
    "Quick links",
    [
      ["About Golden India", `${SITE}/about-us/`],
      ["Jobs", `${SITE}/jobs/`],
      ["Expansion", `${SITE}/expansion/`],
      ["All restaurants", `${SITE}/our-restaurants/`],
      ["Contact us", `${SITE}/contact-us/`],
    ],
  ],
  [
    "Legal",
    [
      ["Impressum", `${SITE}/wp-content/uploads/2026/04/Impressum_GoldenIndia.pdf`],
      ["Datenschutz", `${SITE}/wp-content/uploads/2026/04/PrivacyPolicy_GoldenIndia.pdf`],
      ["AGBs", `${SITE}/wp-content/uploads/2026/04/AGB-GoldenIndia.pdf`],
    ],
  ],
];

export default function V2Footer() {
  return (
    <footer className="border-t border-[#d8a45e]/15 bg-[#0d0908] text-white">
      <div className="mx-auto max-w-[1240px] px-4 pt-16 pb-8 md:px-8">
        <div className="mb-16 flex flex-col items-start justify-between gap-8 rounded-[2rem] border border-[#d8a45e]/20 bg-gradient-to-br from-[#2a0d12] to-[#140d0b] p-8 md:flex-row md:items-center md:p-10">
          <div>
            <p className="v2-eyebrow">Contact us</p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
              {copy.contactTitle}
              <span className="text-[#e8b86a]">.</span>
            </h2>
            <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-white/60">{copy.contactText}</p>
          </div>
          <a href={`${SITE}/contact-us/`} target="_blank" rel="noreferrer" className="v2-btn v2-btn-cream shrink-0">
            Send us a message <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <Image src="/site/logo.svg" alt="Golden India" width={150} height={47} className="h-auto w-40" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/55">
              Open {HOURS.days}. Lunch {HOURS.lunch}, dinner {HOURS.dinner}.
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
              {restaurants.map((r) => (
                <li key={r.id}>
                  <a href={`${SITE}/restaurant/golden-india-${r.id}/`} target="_blank" rel="noreferrer" className="font-semibold hover:text-[#e8b86a]">
                    {r.city}
                  </a>
                  <a href={`tel:${r.phone.replace(/\s/g, "")}`} className="block text-xs text-white/50 hover:text-white">
                    {r.phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-8 sm:grid-cols-3">
            {columns.map(([title, links]) => (
              <nav key={title} aria-label={title}>
                <p className="text-sm font-semibold text-[#f0b968]">{title}</p>
                <ul className="mt-4 space-y-2.5 text-sm text-white/65">
                  {links.map(([label, href]) => (
                    <li key={label}>
                      <a href={href} target="_blank" rel="noreferrer" className="hover:text-white">
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <p className="mt-14 border-t border-white/10 pt-6 text-xs text-white/40">© Copyright 2026 Golden India. All rights reserved.</p>
      </div>
    </footer>
  );
}
