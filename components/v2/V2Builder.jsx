"use client";

import { useState } from "react";
import { dishById, fullName } from "@/data/menu";
import { useTable } from "@/components/TableContext";
import Reveal from "./Reveal";
import { buildIds } from "./data";

const step = 360 / buildIds.length;

export default function V2Builder() {
  const { qty, count, total, change, clear } = useTable();
  const [sent, setSent] = useState("");
  const key = buildIds.map((id) => qty[id] || 0).join(",");
  const isSent = count > 0 && sent === key;
  const prep = count === 0 ? 0 : Math.min(35, 12 + count * 2);

  return (
    <section id="table" className="relative overflow-hidden border-t border-[#d8a45e]/15 bg-[#0d0908] py-24 md:py-32">
      <div className="mx-auto max-w-[1300px] px-5 md:px-10">
        <Reveal className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,5fr)_minmax(0,2fr)] lg:items-start">
          <div>
            <p className="v2-eyebrow">The thaal · the experience</p>
            <h2 className="mt-5 text-5xl leading-[0.98] font-extrabold tracking-[-0.04em] text-white sm:text-6xl">Order for the table.</h2>
            <p className="v2-serif mt-2 text-4xl text-[#d8a45e] italic">Everything turns.</p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#7fd6c8]/80">
              Tap a plate on the thaal or use the list. Dishes arrive together and the table keeps turning until the last grain of rice is gone.
            </p>
            <ul className="mt-8 border-t border-[#d8a45e]/20">
              {buildIds.map((id) => {
                const d = dishById(id);
                return (
                  <li key={id} className="flex items-center gap-3 border-b border-[#d8a45e]/15 py-3">
                    <img src={d.image} alt="" className="size-12 shrink-0 object-contain" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold">{fullName(d)}</p>
                      <p className="text-[11px] text-[#a89b91]">CHF {d.price}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {qty[id] ? (
                        <>
                          <button type="button" onClick={() => change(id, -1)} aria-label={`Remove one ${fullName(d)}`} className="grid size-8 place-items-center rounded-full border border-[#d8a45e]/50 hover:bg-[#d8a45e] hover:text-[#140d0b]">
                            −
                          </button>
                          <span className="w-4 text-center text-sm">{qty[id]}</span>
                        </>
                      ) : null}
                      <button type="button" onClick={() => change(id, 1)} aria-label={`Add ${fullName(d)}`} className="grid size-8 place-items-center rounded-full border border-[#d8a45e]/50 hover:bg-[#d8a45e] hover:text-[#140d0b]">
                        +
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-[640px]">
            <svg viewBox="0 0 400 200" className="absolute -top-[13%] left-[8%] w-[84%]" aria-hidden="true">
              {Array.from({ length: 13 }, (_, i) => (
                <polygon
                  key={i}
                  transform={`rotate(${-90 + (i - 6) * 13} 200 200)`}
                  points="192,200 208,200 214,24 186,24"
                  fill={i % 2 ? "#d94b82" : "#c84b28"}
                  fillOpacity={i % 2 ? 0.85 : 0.95}
                />
              ))}
              <circle cx="200" cy="200" r="70" fill="#0d0908" />
            </svg>
            <div className="v2-ring v2-wood relative aspect-square w-full rounded-full">
              <div className="v2-spin absolute inset-0">
                {buildIds.map((id, k) => {
                  const a = k * step;
                  return (
                    <div key={id} className="absolute top-[36.5%] left-[36.5%] w-[27%]" style={{ transform: `rotate(${a}deg) translateY(-128%) rotate(${-a}deg)` }}>
                      <div className="v2-spin-rev">
                        <button
                          type="button"
                          onClick={() => change(id, 1)}
                          aria-label={`Add ${fullName(dishById(id))}`}
                          className={`relative block w-full rounded-full transition hover:scale-110 ${qty[id] ? "drop-shadow-[0_0_14px_#d8a45e]" : ""}`}
                        >
                          <img src={dishById(id).image} alt="" className="w-full drop-shadow-[0_12px_12px_#000b]" />
                          {qty[id] ? <span className="absolute -top-1 -right-1 grid size-7 place-items-center rounded-full bg-[#d8a45e] text-xs font-bold text-[#140d0b]">{qty[id]}</span> : null}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="absolute inset-[33%] grid place-items-center rounded-full border border-[#d8a45e]/40 bg-[#240810]/80 text-center">
                <div>
                  <p className="text-[9px] font-bold tracking-[0.2em] text-[#a89b91] uppercase">Table total</p>
                  <p key={total} className="text-3xl font-extrabold tracking-tight text-[#f7f1e5]">CHF {total}</p>
                </div>
              </div>
            </div>
          </div>

          <aside className="space-y-4 lg:pt-6">
            {[
              [count, "Items on the table"],
              [prep ? `${prep} min` : "—", "Kitchen time"],
              [count ? (isSent ? "Cooking" : "Ready to send") : "Waiting", "Status"],
            ].map(([v, l]) => (
              <div key={l} className="border-b border-[#d8a45e]/25 pb-3">
                <p className="text-3xl font-extrabold tracking-tight">{v}</p>
                <p className="mt-1 text-[10px] font-bold tracking-[0.18em] text-[#a89b91] uppercase">{l}</p>
              </div>
            ))}
            <p role="status" className="min-h-5 text-xs text-[#7fd6c8]">
              {isSent ? "● In the kitchen (preview, nothing is ordered)" : ""}
            </p>
            <button type="button" disabled={count === 0 || isSent} onClick={() => setSent(key)} className="v2-btn v2-btn-gold w-full disabled:cursor-not-allowed disabled:opacity-40">
              {isSent ? "Sent to the kitchen" : "Send to the kitchen"}
            </button>
            {count > 0 && (
              <button type="button" onClick={() => (setSent(""), clear())} className="w-full text-[10px] font-bold tracking-[0.2em] text-[#a89b91] uppercase underline-offset-4 hover:underline">
                Clear table
              </button>
            )}
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
