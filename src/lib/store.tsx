"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { MENUS, type MenuItem } from "./data";
import { calcTotals } from "./format";

export interface CartLine {
  key: string;
  menuId: string;
  name: string;
  basePrice: number;
  temp: string;
  milk: string;
  milkAddon: number;
  tempAddon: number;
  note: string;
  qty: number;
  unitPrice: number;
}

export type OrderStatus = "brewing" | "ready" | "served" | "paid";

export interface Order {
  id: string;
  table: number;
  zone: string;
  items: CartLine[];
  subtotal: number;
  service: number;
  tax: number;
  total: number;
  payment: string;
  status: OrderStatus;
  createdAt: number;
}

interface Store {
  table: number;
  setTable: (n: number) => void;
  cart: CartLine[];
  addLine: (l: Omit<CartLine, "key" | "unitPrice">) => void;
  incQty: (key: string) => void;
  decQty: (key: string) => void;
  removeLine: (key: string) => void;
  clearCart: () => void;
  cartCount: number;
  subtotal: number;
  payment: string;
  setPayment: (p: string) => void;
  orders: Order[];
  placeOrder: () => Order | null;
  updateStatus: (id: string, s: OrderStatus) => void;
  menus: MenuItem[];
  upsertMenu: (m: MenuItem) => void;
  removeMenu: (id: string) => void;
  toggleMenu: (id: string) => void;
  resetMenus: () => void;
}

const Ctx = createContext<Store | null>(null);

function load<T>(k: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(k);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [table, setTableState] = useState<number>(() =>
    typeof window !== "undefined" ? load("kafe.table", 12) : 12
  );
  const [cart, setCart] = useState<CartLine[]>(() =>
    typeof window !== "undefined" ? load("kafe.cart", [] as CartLine[]) : []
  );
  const [payment, setPayment] = useState(() =>
    typeof window !== "undefined" ? load("kafe.payment", "qris") : "qris"
  );
  const [orders, setOrders] = useState<Order[]>(() =>
    typeof window !== "undefined" ? load("kafe.orders", [] as Order[]) : []
  );
  const [menus, setMenus] = useState<MenuItem[]>(() =>
    typeof window !== "undefined" ? load("kafe.menus", MENUS) : MENUS
  );

  useEffect(() => {
    try {
      localStorage.setItem("kafe.table", JSON.stringify(table));
      localStorage.setItem("kafe.cart", JSON.stringify(cart));
      localStorage.setItem("kafe.payment", JSON.stringify(payment));
      localStorage.setItem("kafe.orders", JSON.stringify(orders));
      localStorage.setItem("kafe.menus", JSON.stringify(menus));
    } catch {
      /* abaikan */
    }
  }, [table, cart, payment, orders, menus]);

  const setTable = (n: number) => setTableState(n);

  const addLine: Store["addLine"] = (l) => {
    const unitPrice = l.basePrice + l.milkAddon + l.tempAddon;
    const key = `${l.menuId}|${l.temp}|${l.milk}|${l.note}`.toLowerCase();
    setCart((prev) => {
      const found = prev.find((c) => c.key === key);
      if (found) {
        return prev.map((c) => (c.key === key ? { ...c, qty: Math.min(10, c.qty + l.qty) } : c));
      }
      return [...prev, { ...l, key, unitPrice }];
    });
  };

  const incQty = (key: string) =>
    setCart((prev) => prev.map((c) => (c.key === key ? { ...c, qty: Math.min(10, c.qty + 1) } : c)));
  const decQty = (key: string) =>
    setCart((prev) =>
      prev.flatMap((c) => {
        if (c.key !== key) return [c];
        if (c.qty <= 1) return [];
        return [{ ...c, qty: c.qty - 1 }];
      })
    );
  const removeLine = (key: string) => setCart((prev) => prev.filter((c) => c.key !== key));
  const clearCart = () => setCart([]);

  const cartCount = useMemo(() => cart.reduce((a, c) => a + c.qty, 0), [cart]);
  const subtotal = useMemo(() => cart.reduce((a, c) => a + c.unitPrice * c.qty, 0), [cart]);

  const placeOrder = (): Order | null => {
    if (cart.length === 0) return null;
    const t = calcTotals(subtotal);
    const seq = 2081 + orders.length;
    const order: Order = {
      id: `KALA-${seq}`,
      table,
      zone: "North Courtyard",
      items: cart,
      subtotal: t.subtotal,
      service: t.service,
      tax: t.tax,
      total: t.total,
      payment,
      status: "brewing",
      createdAt: Date.now(),
    };
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    return order;
  };

  const updateStatus = (id: string, s: OrderStatus) =>
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status: s } : o)));

  const upsertMenu = (m: MenuItem) =>
    setMenus((prev) => {
      const exists = prev.some((x) => x.id === m.id);
      if (exists) return prev.map((x) => (x.id === m.id ? m : x));
      return [...prev, m];
    });
  const removeMenu = (id: string) => setMenus((prev) => prev.filter((x) => x.id !== id));
  const toggleMenu = (id: string) =>
    setMenus((prev) => prev.map((x) => (x.id === id ? { ...x, available: !x.available } : x)));
  const resetMenus = () => setMenus(MENUS);

  const value: Store = {
    table,
    setTable,
    cart,
    addLine,
    incQty,
    decQty,
    removeLine,
    clearCart,
    cartCount,
    subtotal,
    payment,
    setPayment,
    orders,
    placeOrder,
    updateStatus,
    menus,
    upsertMenu,
    removeMenu,
    toggleMenu,
    resetMenus,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore(): Store {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore harus di dalam StoreProvider");
  return s;
}
