"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { dishById, dishes, fullName, groups, ORDER_URL } from "@/data/menu";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";
import DishArt, { RingText } from "./DishArt";
import { useTable } from "./TableContext";

// Place plates on one ring, or one in the middle plus a ring when the table fills up.
function spot(i, count) {
  if (count === 1) return { x: 50, y: 50, size: 46 };
  const size = count <= 4 ? 39 : count <= 7 ? 31 : count <= 11 ? 24 : 19;
  const centre = count > 5;
  if (centre && i === 0) return { x: 50, y: 50, size };
  const ring = centre ? count - 1 : count;
  const a = (((centre ? i - 1 : i) / ring) * 360 - 90) * (Math.PI / 180);
  const radius = count <= 4 ? 25 : count <= 11 ? 33 : 38;
  return { x: 50 + radius * Math.cos(a), y: 50 + radius * Math.sin(a), size };
}

// A plate flies from the menu row that was tapped to its seat on the table.
function Plate({ id, place, quantity, origins }) {
  const ref = useRef(null);
  useGSAP(
    () => {
      const from = origins.current[id];
      gsap.matchMedia().add(MOTION, () => {
        if (!from) {
          gsap.from(".fly", { scale: 0, rotation: -60, duration: 0.7, ease: "back.out(1.6)" });
          return;
        }
        const to = ref.current.getBoundingClientRect();
        const dx = from.left + from.width / 2 - (to.left + to.width / 2);
        const dy = from.top + from.height / 2 - (to.top + to.height / 2);
        gsap
          .timeline()
          .from(".fly", { x: dx, duration: 0.95, ease: "power2.inOut" }, 0)
          .from(".fly", { y: dy, duration: 0.95, ease: "back.inOut(1.4)" }, 0)
          .from(".fly", { scale: from.width / to.width, rotation: 200, duration: 0.95, ease: "power2.out" }, 0);
      });
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      className="plate-slot pointer-events-none absolute aspect-square"
      style={{ left: `${(place.x - place.size / 2).toFixed(2)}%`, top: `${(place.y - place.size / 2).toFixed(2)}%`, width: `${place.size}%` }}
    >
      <div className="fly relative">
        <DishArt dish={dishById(id)} className="w-full" loading="eager" />
        {quantity > 1 && <span className="absolute top-0 right-0 grid size-6 place-items-center rounded-full bg-coral text-[11px] font-semibold text-espresso">{quantity}</span>}
      </div>
    </div>
  );
}

function Confirmation({ ticket, onNew, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      gsap.from(ref.current, { y: 60, scale: 0.9, duration: 0.6, ease: "back.out(1.4)" });
    });
  });

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-labelledby="ticket-title"
      className="m-auto w-[min(90vw,24rem)] rounded-2xl bg-cream p-8 text-center text-ink backdrop:bg-espresso/70 backdrop:backdrop-blur-sm"
    >
      <p className="eyebrow justify-center">Table 04 · preview order</p>
      <h3 id="ticket-title" className="mt-4 font-display text-4xl">
        In the <em className="text-rust">kitchen.</em>
      </h3>
      <p className="mt-3 text-sm text-ink/70">
        {ticket.count} {ticket.count === 1 ? "item" : "items"}, CHF {ticket.total}. This is a demonstration: nothing was sent to a restaurant.
      </p>
      <a href={ORDER_URL} target="_blank" rel="noreferrer" className="btn mt-6 block bg-ink text-ivory hover:bg-rust">
        Order for real online
      </a>
      <button type="button" onClick={onNew} className="btn mt-2 w-full border border-ink/20 hover:border-ink">
        Start a new order
      </button>
      <button type="button" onClick={onClose} className="mt-4 text-xs text-muted underline">
        Close
      </button>
    </dialog>
  );
}

// `featured` is the short home-page version: a few signature dishes and a link to the full menu.
export default function TableBuilder({ featured = false }) {
  const { qty, order, count, total, change, clear } = useTable();
  const [ticket, setTicket] = useState(null);
  // Remembers what was sent, so any later change (from any section) re-enables sending.
  const [sentKey, setSentKey] = useState("");
  const key = order.map((id) => `${id}:${qty[id]}`).join("|");
  const sent = count > 0 && sentKey === key;
  // Where each newly tapped dish started, so its plate can fly from there.
  const origins = useRef({});
  const tint = order.length ? dishById(order[order.length - 1]).tint : "#23140e";

  const add = (id, e) => {
    if (!qty[id]) origins.current[id] = e.currentTarget.closest("li").querySelector("[data-origin]").getBoundingClientRect();
    change(id, 1);
  };
  const remove = (id, amount) => {
    if (qty[id] <= amount) delete origins.current[id];
    change(id, -amount);
  };
  const reset = () => {
    origins.current = {};
    setSentKey("");
    clear();
  };

  return (
    <section id="menu" className="anchor text-ivory transition-colors duration-1000" style={{ backgroundColor: tint }}>
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-24 md:px-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
        <div className="z-10 lg:sticky lg:top-20 lg:self-start">
          <div className="wood relative mx-auto aspect-square w-[min(100%,max(280px,min(480px,50svh)))] rounded-full p-[3.5%]">
            <div className="linen-table relative size-full rounded-full">
              <RingText text="SET YOUR OWN TABLE · A SEAT KEPT FOR YOU ·" className="turn-slow absolute inset-[1%] text-ink/30" />
              {order.length === 0 && (
                <p className="absolute inset-0 grid place-items-center px-16 text-center font-display text-xl text-ink/55 italic">Tap a dish and it lands here.</p>
              )}
              {order.map((id, i) => (
                <Plate key={id} id={id} place={spot(i, order.length)} quantity={qty[id]} origins={origins} />
              ))}
            </div>
          </div>

          <div className="mx-auto mt-6 max-w-md rounded-2xl bg-cream p-5 text-ink shadow-2xl">
            <div className="flex items-baseline justify-between">
              <h3 className="font-display text-2xl">Your table</h3>
              <span className="text-xs text-muted">
                {count} {count === 1 ? "item" : "items"}
                {count > 0 && (
                  <button type="button" onClick={reset} className="ml-3 underline hover:text-rust">
                    Clear table
                  </button>
                )}
              </span>
            </div>
            {order.length === 0 ? (
              <p className="py-4 text-sm text-muted">Nothing on the table yet.</p>
            ) : (
              <ul data-lenis-prevent className="my-3 max-h-28 overflow-y-auto text-sm">
                {order.map((id) => (
                  <li key={id} className="enter flex items-center gap-3 border-b border-ink/10 py-1.5">
                    <span className="min-w-0 flex-1 truncate">{fullName(dishById(id))}</span>
                    <span className="text-muted">× {qty[id]}</span>
                    <span className="w-16 text-right">CHF {qty[id] * dishById(id).price}</span>
                    <button type="button" onClick={() => remove(id, qty[id])} aria-label={`Remove ${fullName(dishById(id))}`} className="px-1 text-muted hover:text-rust">
                      ×
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <div className="flex items-baseline justify-between">
              <span className="text-[11px] tracking-[0.2em] text-muted uppercase">Subtotal</span>
              <span key={total} className="pop font-display text-3xl">
                CHF {total}
              </span>
            </div>
            <p role="status" className="mt-1 h-4 text-xs text-rust">
              {sent ? "● In the kitchen (preview)" : ""}
            </p>
            <button
              type="button"
              disabled={count === 0 || sent}
              onClick={() => {
                setSentKey(key);
                setTicket({ count, total });
              }}
              className="btn mt-2 w-full bg-ink text-ivory hover:bg-rust disabled:cursor-not-allowed disabled:opacity-40"
            >
              {sent ? "Sent to the kitchen" : "Send to the kitchen →"}
            </button>
          </div>
        </div>

        <div>
          <p className="eyebrow">{featured ? "A taste of the menu" : "The menu"}</p>
          <h2 data-reveal className="mt-4 font-display text-4xl sm:text-5xl">
            {featured ? "Build your table" : "Set your own table"}
          </h2>
          {(featured ? groups.slice(0, 1) : groups).map((group) => (
            <div key={group} className="mt-10">
              <h3 className="border-b border-ivory/15 pb-3 text-[11px] tracking-[0.25em] text-coral uppercase">{group}</h3>
              <ul>
                {dishes
                  .filter((d) => d.group === group)
                  .slice(0, featured ? 5 : undefined)
                  .map((d) => (
                    <li key={d.id} className="group flex items-center gap-3 border-b border-ivory/10 py-4 sm:gap-4">
                      <span data-origin className="block w-16 shrink-0 sm:w-20">
                        <DishArt dish={d} className="w-full transition-transform duration-700 group-hover:scale-110 group-hover:rotate-45" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className={`font-display text-xl leading-tight transition-colors ${qty[d.id] ? "text-coral" : ""}`}>{fullName(d)}</p>
                        <p className="mt-1 text-xs leading-relaxed text-ivory/55">{d.note}</p>
                        <p className="mt-1 text-sm sm:hidden">CHF {d.price}</p>
                      </div>
                      <span className="hidden text-sm whitespace-nowrap sm:block">CHF {d.price}</span>
                      <div className="flex shrink-0 items-center gap-1.5">
                        {qty[d.id] ? (
                          <>
                            <button type="button" onClick={() => remove(d.id, 1)} aria-label={`Remove one ${fullName(d)}`} className="round-btn">
                              −
                            </button>
                            <span key={qty[d.id]} className="pop w-5 text-center text-sm">
                              {qty[d.id]}
                            </span>
                          </>
                        ) : null}
                        <button type="button" onClick={(e) => add(d.id, e)} aria-label={`Add ${fullName(d)}`} className="round-btn">
                          +
                        </button>
                      </div>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
          {featured && (
            <Link href="/menu" className="btn mt-8 inline-block border border-gold/40 text-gold hover:bg-gold hover:text-espresso">
              See the full menu →
            </Link>
          )}
          <p className="mt-6 text-xs text-muted">Sample menu and prices. Please tell your server about any allergies.</p>
        </div>
      </div>

      {ticket && (
        <Confirmation
          ticket={ticket}
          onClose={() => setTicket(null)}
          onNew={() => {
            setTicket(null);
            reset();
          }}
        />
      )}
    </section>
  );
}
