"use client";

import { useState, useSyncExternalStore } from "react";
import { BOOKING_URL, dishById, drinks, fullName, restaurants, slots } from "@/data/menu";
import DishArt from "./DishArt";

const noop = () => () => {};
// Local calendar date, read only in the browser so prerendering stays static.
const localToday = () => new Date().toLocaleDateString("sv-SE");

export function CellarSection() {
  return (
    <section id="cellar" className="anchor linen-paper text-ink">
      <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <div className="grid items-end gap-6 lg:grid-cols-2">
          <div>
            <p className="eyebrow">The cellar</p>
            <h2 className="mt-4 font-display text-5xl sm:text-6xl">
              Indian, <em className="text-rust">mostly.</em>
            </h2>
          </div>
          <p className="max-w-md leading-relaxed text-ink/70">Bottles from Maharashtra and Karnataka, chosen to stand up to the tandoor and stay out of the way of the spice.</p>
        </div>
        <ul className="mt-12 border-t border-ink/15">
          {drinks.map((w) => (
            <li key={w.name} data-reveal className="grid grid-cols-[1fr_auto] items-center gap-3 border-b border-ink/15 py-5 md:grid-cols-[2fr_2fr_1fr]">
              <div>
                <p className="font-display text-2xl">{w.name}</p>
                <p className="text-[10px] tracking-[0.18em] text-muted uppercase">{w.origin}</p>
              </div>
              <div className="col-span-2 row-start-2 flex items-center gap-3 text-sm text-ink/65 md:col-span-1 md:row-start-auto">
                <DishArt dish={dishById(w.pair)} className="w-14 shrink-0" />
                With {fullName(dishById(w.pair)).toLowerCase()}
              </div>
              <p className="text-right text-sm whitespace-nowrap">
                CHF {w.glass} <span className="text-muted">glass</span>
                <span className="mx-2 text-muted">/</span>CHF {w.bottle}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-muted">Sample list and prices.</p>
      </div>
    </section>
  );
}

export default function ReservationSection() {
  const today = useSyncExternalStore(noop, localToday, () => "");
  const [city, setCity] = useState(restaurants[0].city);
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("19:30");
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [done, setDone] = useState(false);
  const place = restaurants.find((r) => r.city === city);

  const submit = (e) => {
    e.preventDefault();
    setDone(true);
  };

  return (
    <section id="visit" className="anchor relative overflow-hidden bg-espresso text-ivory">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-[3fr_2fr]">
        <div>
          <p className="eyebrow">Reserve table</p>
          <h2 className="mt-4 font-display text-5xl sm:text-6xl">
            A table for <em className="text-coral">{guests === 2 ? "two." : `${guests}.`}</em>
          </h2>
          {done ? (
            <div key="done" role="status" className="enter mt-10 max-w-xl rounded-2xl bg-cream p-8 text-ink">
              <p className="font-display text-3xl">Your details, {name}.</p>
              <p className="mt-3 text-sm text-ink/70">
                {guests} {guests === 1 ? "guest" : "guests"} · {date} · {time} · Golden India {city}
              </p>
              <p className="mt-3 text-sm text-rust">This preview does not reserve a table. Confirm it on the booking page or call {place.phone}.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={BOOKING_URL} target="_blank" rel="noreferrer" className="btn bg-ink text-ivory hover:bg-rust">
                  Confirm booking
                </a>
                <button type="button" onClick={() => setDone(false)} className="btn border border-ink/20 hover:border-ink">
                  Change details
                </button>
              </div>
            </div>
          ) : (
            <form key="form" onSubmit={submit} className="enter mt-10 grid max-w-xl gap-5 sm:grid-cols-2">
              <label className="label sm:col-span-2">
                Restaurant
                <select value={city} onChange={(e) => setCity(e.target.value)} className="field">
                  {restaurants.map((r) => (
                    <option key={r.city}>{r.city}</option>
                  ))}
                </select>
              </label>
              <div className="label">
                Guests
                <div className="field flex items-center justify-between">
                  <button type="button" onClick={() => setGuests(Math.max(1, guests - 1))} aria-label="Fewer guests" className="px-2">
                    −
                  </button>
                  <output className="text-sm">{guests}</output>
                  <button type="button" onClick={() => setGuests(Math.min(12, guests + 1))} aria-label="More guests" className="px-2">
                    +
                  </button>
                </div>
              </div>
              <label className="label">
                Date
                <input type="date" required min={today} value={date} onChange={(e) => setDate(e.target.value)} className="field" />
              </label>
              <fieldset className="label sm:col-span-2">
                <legend className="mb-2">Time</legend>
                <div className="flex flex-wrap gap-2">
                  {slots.map((s) => (
                    <button
                      key={s}
                      type="button"
                      aria-pressed={time === s}
                      onClick={() => setTime(s)}
                      className={`rounded-full border px-4 py-2 text-xs transition ${time === s ? "border-cream bg-cream text-ink" : "border-ivory/20 text-ivory hover:border-blush"}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </fieldset>
              <label className="label">
                Name
                <input required pattern=".*\S.*" autoComplete="name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} className="field" />
              </label>
              <label className="label">
                Email or phone
                <input required pattern=".*\S.*" placeholder="How we reach you" value={contact} onChange={(e) => setContact(e.target.value)} className="field" />
              </label>
              <button type="submit" className="btn justify-self-start bg-cream text-ink hover:bg-blush">
                Hold my table
              </button>
            </form>
          )}
        </div>

        <aside className="text-sm">
          <h3 className="eyebrow">Opening hours</h3>
          <dl className="mt-4">
            {[
              ["Lunch, Mon to Sun", "11:45 – 14:15"],
              ["Dinner, Mon to Sun", "17:30 – 22:00"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between border-b border-ivory/10 py-2.5">
                <dt className="text-ivory/60">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-2 text-xs text-muted">The same hours at all eight restaurants.</p>
          <h3 className="eyebrow mt-10">Find us · {place.city}</h3>
          <address className="mt-4 leading-relaxed not-italic">
            {place.address}
            <br />
            <a href={`tel:${place.phone.replace(/\s/g, "")}`} className="underline underline-offset-4 hover:text-coral">
              {place.phone}
            </a>
          </address>
          <div data-speed="0.6" className="mt-10 -mr-24 ml-auto w-72 md:-mr-40 md:w-96">
            <DishArt dish={dishById("tikka-masala")} className="w-full" />
          </div>
        </aside>
      </div>
    </section>
  );
}
