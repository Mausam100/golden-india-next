"use client";

import { useState, useSyncExternalStore } from "react";
import { BOOKING_URL, HOURS, restaurants, slots } from "@/data/menu";
import { Bloom, CurryLeaf, Ingredient } from "./Art";
import Reveal from "./Reveal";

const noop = () => () => {};
const localToday = () => new Date().toLocaleDateString("sv-SE");
const r1 = (v) => Math.round(v * 10) / 10;

// A marigold garland that sags between pegs, with a bloom hanging at each peg.
function Swag() {
  const swags = 4;
  const w = 1200 / swags;
  const beads = [];
  const pegs = [];
  for (let k = 0; k < swags; k++) {
    const x0 = k * w;
    const x1 = x0 + w;
    for (let i = 0; i <= 26; i++) {
      const t = i / 26;
      const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * (x0 + w / 2) + t * t * x1;
      const y = (1 - t) * (1 - t) * 14 + 2 * (1 - t) * t * 110 + t * t * 14;
      beads.push([r1(x), r1(y), `${k}-${i}`]);
    }
    pegs.push(x1);
  }
  return (
    <svg viewBox="0 0 1200 170" className="pointer-events-none w-full" aria-hidden="true">
      <defs>
        <radialGradient id="bead" cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#ffd37a" />
          <stop offset="1" stopColor="#e8791f" />
        </radialGradient>
      </defs>
      {beads.map(([x, y, key]) => (
        <circle key={key} cx={x} cy={y} r="8" fill="url(#bead)" />
      ))}
      {pegs.slice(0, -1).map((x) => (
        <g key={x}>
          <path d={`M${x} 18V70`} stroke="#d8a45e" strokeWidth="1.5" />
          <circle cx={x} cy="80" r="11" fill="#c6281a" />
          <circle cx={x} cy="80" r="4" fill="#7a140c" />
        </g>
      ))}
    </svg>
  );
}

export default function V2Reserve() {
  const today = useSyncExternalStore(noop, localToday, () => "");
  const [city, setCity] = useState(restaurants[0].city);
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("19:30");
  const [name, setName] = useState("");
  const [done, setDone] = useState(false);
  const place = restaurants.find((r) => r.city === city);

  return (
    <>
      <section id="reserve" className="v2-grid relative overflow-hidden border-t border-[#d8a45e]/15 bg-[#0d0908] py-24 md:py-32">
        <div className="mx-auto grid max-w-[1200px] items-center gap-14 px-5 md:px-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,3.4fr)]">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.2rem] border border-white/10 bg-[radial-gradient(circle_at_20%_0%,#8a1a2c,#4a0f1a_55%,#2a0a10)] shadow-[0_40px_100px_#000c]">
              <div className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-[#e8a03c]/20 blur-3xl" />
              <div className="relative px-6 py-10 sm:px-12 sm:py-14">
                <p className="v2-eyebrow">Reserve table</p>
                <h2 className="mt-5 text-5xl leading-[0.98] font-extrabold tracking-[-0.04em] text-white sm:text-6xl">
                  Pull up <span className="v2-serif font-semibold text-[#f0b968] italic">a chair.</span>
                </h2>
                <p className="mt-3 text-[15px] text-white/65">A table for {guests === 1 ? "one" : guests}, whenever you are ready.</p>

                {done ? (
                  <div role="status" className="mt-10 max-w-md">
                    <p className="v2-display text-3xl font-extrabold">Thank you, {name}.</p>
                    <p className="mt-3 text-sm text-[#e7d8c2]">
                      {guests} {guests === 1 ? "guest" : "guests"} · {date} · {time} · Golden India {city}
                    </p>
                    <p className="mt-3 text-sm text-[#e8b86a]">This preview does not reserve a table. Confirm on the booking page or call {place.phone}.</p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <a href={BOOKING_URL} target="_blank" rel="noreferrer" className="v2-btn v2-btn-cream">
                        Confirm booking
                      </a>
                      <button type="button" onClick={() => setDone(false)} className="v2-btn v2-btn-line">
                        Change details
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setDone(true);
                    }}
                    className="mt-9 grid max-w-xl gap-x-5 gap-y-5 sm:grid-cols-2"
                  >
                    <label className="v2-label sm:col-span-2">
                      Name
                      <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="v2-line" />
                    </label>
                    <label className="v2-label sm:col-span-2">
                      Restaurant
                      <select value={city} onChange={(e) => setCity(e.target.value)} className="v2-line">
                        {restaurants.map((r) => (
                          <option key={r.city} className="bg-[#140d0b]">
                            {r.city}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="v2-label">
                      Date
                      <input type="date" required min={today} value={date} onChange={(e) => setDate(e.target.value)} className="v2-line" />
                    </label>
                    <div className="v2-label">
                      Guests
                      <div className="v2-line flex items-center justify-between">
                        <button type="button" onClick={() => setGuests(Math.max(1, guests - 1))} aria-label="Fewer guests" className="px-2">
                          −
                        </button>
                        <output>{guests}</output>
                        <button type="button" onClick={() => setGuests(Math.min(12, guests + 1))} aria-label="More guests" className="px-2">
                          +
                        </button>
                      </div>
                    </div>
                    <fieldset className="v2-label sm:col-span-2">
                      <legend className="mb-2">Time</legend>
                      <div className="flex flex-wrap gap-2">
                        {slots.map((s) => (
                          <button
                            key={s}
                            type="button"
                            aria-pressed={time === s}
                            onClick={() => setTime(s)}
                            className={`rounded-full border px-4 py-2 text-sm font-medium transition ${time === s ? "border-transparent bg-[#efddb9] text-[#1a100c]" : "border-white/20 bg-white/5 text-white/80 hover:border-white/50"}`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </fieldset>
                    <div className="sm:col-span-2">
                      <button type="submit" className="v2-btn v2-btn-cream min-w-48 !py-3.5">
                        Hold my table <span aria-hidden="true">→</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <dl className="v2-glass space-y-7 rounded-[2rem] p-7">
              <div>
                <dt className="text-sm font-semibold text-[#f0b968]">Find us</dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-white/75">
                  Golden India {place.city}
                  <br />
                  {place.address}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-[#f0b968]">Hours</dt>
                <dd className="mt-1.5 text-[15px] text-white/75">{HOURS.days}
                  <br />
                  Lunch {HOURS.lunch} · Dinner {HOURS.dinner}</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-[#f0b968]">Say namaste</dt>
                <dd className="mt-1.5 text-[15px] text-white/75">
                  <a href={`tel:${place.phone.replace(/\s/g, "")}`} className="hover:text-[#d8a45e]">
                    {place.phone}
                  </a>
                  <p className="mt-2 text-xs text-[#a89b91]">Tell us about allergies when you book and we will cook around them.</p>
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      <section aria-label="Golden India" className="relative overflow-hidden border-t border-[#d8a45e]/15 bg-gradient-to-b from-[#4a0f1a] to-[#1a0509] pt-6 text-center">
        <Swag />
        <div className="relative px-5 pt-6 pb-20">
          <p className="v2-eyebrow justify-center">Golden India · Switzerland</p>
          <h2 className="v2-display mt-6 text-4xl font-extrabold sm:text-6xl">
            Big flavours, <span className="v2-serif text-[#d8a45e] italic">bigger tables.</span>
          </h2>
          <p aria-hidden="true" className="v2-display mt-10 -mb-[0.2em] bg-gradient-to-b from-[#fff3d6] via-[#e6c68e] to-[#8a5a1e] bg-clip-text text-[13vw] leading-none font-black tracking-tight whitespace-nowrap text-transparent uppercase">
            Golden India
          </p>
          <div className="pointer-events-none absolute bottom-6 left-[3%] flex w-[16%] max-w-40 gap-1" aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <Ingredient key={i} type="chilli" className="w-1/3" />
            ))}
          </div>
          <div className="pointer-events-none absolute right-[4%] bottom-6 w-[6%] max-w-16 rotate-12" aria-hidden="true">
            <CurryLeaf />
          </div>
          <div className="pointer-events-none absolute top-8 right-[16%] hidden w-[7%] max-w-20 sm:block" aria-hidden="true">
            <Bloom />
          </div>
        </div>
      </section>
    </>
  );
}
