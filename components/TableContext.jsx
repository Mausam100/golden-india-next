"use client";

import { createContext, useContext, useState } from "react";
import { dishById } from "@/data/menu";

const Ctx = createContext(null);

export function TableProvider({ children }) {
  const [items, setItems] = useState([]);

  const change = (id, delta) =>
    setItems((prev) => {
      if (!prev.some((i) => i.id === id)) return delta > 0 ? [...prev, { id, n: delta }] : prev;
      return prev.map((i) => (i.id === id ? { id, n: Math.min(20, i.n + delta) } : i)).filter((i) => i.n > 0);
    });

  const value = {
    qty: Object.fromEntries(items.map((i) => [i.id, i.n])),
    order: items.map((i) => i.id),
    count: items.reduce((s, i) => s + i.n, 0),
    total: items.reduce((s, i) => s + i.n * dishById(i.id).price, 0),
    change,
    clear: () => setItems([]),
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useTable() {
  const table = useContext(Ctx);
  if (!table) throw new Error("useTable needs TableProvider");
  return table;
}
