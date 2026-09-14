"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import BottomNav from "@/components/BottomNav";
import { MILK_OPTIONS, TEMP_OPTIONS, TABLES, type MenuItem } from "@/lib/data";
import { formatRupiah } from "@/lib/format";
import { useStore } from "@/lib/store";

const CATS = ["Semua", "Specialty Coffee", "Artisanal Pastry", "Brunch"] as const;

function tagStyle(kind?: string) {
  if (kind === "best") return "bg-[#ffca98] text-[#7a532a]";
  if (kind === "fresh" || kind === "veg") return "bg-[#a3f4bb] text-[#00522c]";
  if (kind === "soldout") return "bg-[#ba1a1a] text-white";
  return "bg-[#ebe8e3] text-[#50443f]";
}

function OrderInner() {
  const params = useSearchParams();
  const mejaParam = Number(params.get("meja") || 12);
  const { table, setTable, cartCount, subtotal, menus } = useStore();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<(typeof CATS)[number]>("Semua");
  const [selected, setSelected] = useState<MenuItem | null>(null);

  // sinkron ?meja= ke store sekali
  useMemo(() => {
    if (mejaParam >= 1 && mejaParam <= 18 && mejaParam !== table) setTable(mejaParam);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mejaParam]);

  const filtered = menus.filter((m) => {
    const okCat = cat === "Semua" || m.category === cat;
    const okQ = (m.name + " " + m.desc).toLowerCase().includes(q.toLowerCase());
    return okCat && okQ;
  });

  const zone = TABLES.find((t) => t.no === table)?.zone ?? "North Courtyard";

  return (
    <div className="min-h-screen bg-[#fcf9f4] pb-32">
      <header className="fixed top-0 inset-x-0 z-40 bg-[#fcf9f4]/90 backdrop-blur-xl border-b border-[#3d2314]/5">
        <div className="max-w-[480px] mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="font-bold text-[#250f03]">Kala Coffee</span>
            <span className="text-[11px] text-[#7d562d]">
              Table {table} • {zone}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] px-2 py-1 rounded-full bg-[#ebe8e3] text-[#50443f]">Moka POS</span>
            <Link href="/admin" className="w-8 h-8 rounded-full bg-[#250f03] text-white flex items-center justify-center">
              <span className="material-symbols-outlined text-[18px]">person</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-[480px] mx-auto px-4 pt-20">
        <div className="bg-[#f6f3ee] p-3.5 rounded-xl flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#ffca98] text-[#7a532a] flex items-center justify-center">
              <span className="material-symbols-outlined text-[18px]">table_restaurant</span>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-[#7d562d] font-bold">Lokasi Meja</p>
              <p className="font-bold text-[#1c1c19]">
                Meja {table} • {zone}
              </p>
            </div>
          </div>
          <select
            value={table}
            onChange={(e) => setTable(Number(e.target.value))}
            className="text-xs font-bold bg-white border border-[#3d2314]/10 rounded-lg px-2 py-1.5"
            aria-label="Ganti meja"
          >
            {TABLES.map((t) => (
              <option key={t.no} value={t.no}>
                Meja {t.no} — {t.zone}
              </option>
            ))}
          </select>
        </div>

        <div className="relative mt-3">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#82746e]">
            search
          </span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Cari kopi, pastry, atau sarapan..."
            className="w-full bg-[#f6f3ee] pl-10 pr-4 py-2.5 rounded-xl text-sm outline-none focus:bg-white border border-transparent focus:border-[#d4a373]"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar py-3">
          {CATS.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold ${
                cat === c ? "bg-[#3d2314] text-white" : "bg-white text-[#50443f] shadow-sm"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="bg-[#ebe8e3] rounded-xl p-4 mb-4 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold text-[#7d562d] uppercase">Fresh Daily Roast</p>
            <h3 className="font-bold text-[#250f03]">Flores Bajawa Anaerob</h3>
            <p className="text-xs text-[#50443f]">Notes: dried fig, red wine hint, cane sugar.</p>
          </div>
          <div className="w-14 h-14 rounded-lg bg-white flex items-center justify-center text-[#3d2314]">
            <span className="material-symbols-outlined text-[32px]">coffee</span>
          </div>
        </div>

        <div className="flex items-center justify-between mb-2">
          <h2 className="font-bold text-[#250f03]">Katalog Menu</h2>
          <span className="text-xs text-[#706e6b]">{filtered.length} pilihan</span>
        </div>

        <div className="flex flex-col gap-3">
          {filtered.map((m) => (
            <div
              key={m.id}
              className={`rounded-xl p-3.5 flex gap-3 shadow-sm ${
                m.available ? "bg-white" : "bg-[#f6f3ee] opacity-60"
              }`}
            >
              <div className="w-[88px] h-[88px] rounded-lg bg-[#f0ede9] flex items-center justify-center shrink-0 relative overflow-hidden">
                <span className="material-symbols-outlined text-[36px] text-[#3d2314]/30">local_cafe</span>
                {m.tag && (
                  <span
                    className={`absolute top-1 left-1 px-1.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${tagStyle(
                      m.tagKind
                    )}`}
                  >
                    {m.tag}
                  </span>
                )}
              </div>
              <div className="flex-1 min-w-0 flex flex-col justify-between">
                <div>
                  <h4 className="font-bold text-[#250f03] truncate">{m.name}</h4>
                  <p className="text-xs text-[#706e6b] line-clamp-2 mt-0.5">{m.desc}</p>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <span className="font-bold text-[#250f03]">{formatRupiah(m.price)}</span>
                  {m.available ? (
                    <button
                      onClick={() => setSelected(m)}
                      className="px-3 py-1.5 rounded-lg bg-[#3d2314] text-white text-xs font-bold flex items-center gap-1 active:scale-95"
                    >
                      <span className="material-symbols-outlined text-[16px]">add</span> Tambah
                    </button>
                  ) : (
                    <button disabled className="px-3 py-1.5 rounded-lg bg-[#ebe8e3] text-[#82746e] text-xs font-bold">
                      Habis
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {cartCount > 0 && (
          <div className="sticky bottom-20 mt-6">
            <div className="bg-[#250f03] text-white p-3 rounded-2xl shadow-xl flex items-center justify-between gap-3">
              <div className="pl-1">
                <p className="text-[11px] text-[#ffca98]">{cartCount} item di pesanan</p>
                <p className="font-bold">{formatRupiah(subtotal)}</p>
              </div>
              <Link
                href="/cart"
                className="h-11 px-4 rounded-xl bg-[#ffca98] text-[#2c1600] text-sm font-bold flex items-center gap-1"
              >
                Tinjau Pesanan <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
            </div>
          </div>
        )}
      </main>

      {selected && (
        <CustomizeSheet menu={selected} onClose={() => setSelected(null)} onAdded={() => setSelected(null)} />
      )}
      <BottomNav />
    </div>
  );
}

function CustomizeSheet({
  menu,
  onClose,
  onAdded,
}: {
  menu: MenuItem;
  onClose: () => void;
  onAdded: () => void;
}) {
  const { addLine } = useStore();
  const [temp, setTemp] = useState(TEMP_OPTIONS[0]);
  const [milk, setMilk] = useState(MILK_OPTIONS[0]);
  const [note, setNote] = useState("");
  const [qty, setQty] = useState(1);

  const unit = menu.price + temp.addon + milk.addon;
  const total = unit * qty;

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center">
      <div className="absolute inset-0 bg-black/45" onClick={onClose} />
      <div className="relative w-full max-w-[480px] bg-white rounded-t-3xl p-5 max-h-[92vh] overflow-y-auto">
        <div className="w-10 h-1.5 rounded-full bg-[#ebe8e3] mx-auto mb-3" />
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#ffca98]/40 text-[#7a532a]">
            Paling Disukai
          </span>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-[#f6f3ee] flex items-center justify-center">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        <div className="flex items-baseline justify-between gap-2 mt-2">
          <h2 className="text-xl font-bold text-[#250f03]">{menu.name}</h2>
          <span className="font-bold text-[#7d562d]">{formatRupiah(menu.price)}</span>
        </div>
        <p className="text-sm text-[#50443f] mt-1">{menu.desc}</p>
        {menu.tasting && (
          <div className="mt-2 p-3 rounded-xl bg-[#f6f3ee] text-xs">
            <p className="font-bold text-[#7d562d] uppercase text-[10px]">Profil Rasa</p>
            <p className="font-semibold">{menu.tasting}</p>
          </div>
        )}

        <p className="font-bold mt-4 mb-2">Temperatur Suhu</p>
        <div className="grid grid-cols-2 gap-2">
          {TEMP_OPTIONS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTemp(t)}
              className={`p-3 rounded-xl text-left text-sm font-bold ${
                temp.id === t.id ? "bg-[#250f03] text-white" : "bg-[#f6f3ee]"
              }`}
            >
              {t.name}
              <span className="block text-[11px] font-normal opacity-70">{t.desc}</span>
            </button>
          ))}
        </div>

        <p className="font-bold mt-4 mb-2">Pilihan Susu</p>
        <div className="flex flex-col gap-2">
          {MILK_OPTIONS.map((mk) => (
            <button
              key={mk.id}
              onClick={() => setMilk(mk)}
              className={`p-3.5 rounded-xl text-left flex justify-between items-center ${
                milk.id === mk.id ? "bg-[#ebe8e3]" : "bg-[#f6f3ee]"
              }`}
            >
              <span>
                <span className="block text-sm font-bold">{mk.name}</span>
                <span className="block text-xs text-[#706e6b]">{mk.desc}</span>
              </span>
              <span className="text-xs font-bold text-[#7d562d]">
                {mk.addon === 0 ? "Gratis" : `+${formatRupiah(mk.addon)}`}
              </span>
            </button>
          ))}
        </div>

        <label className="font-bold mt-4 block text-sm">Catatan Khusus Barista</label>
        <input
          value={note}
          onChange={(e) => setNote(e.target.value.slice(0, 60))}
          placeholder="Cth: less sweet, ekstra hot"
          className="w-full h-12 px-3.5 rounded-xl bg-[#f6f3ee] text-sm mt-1 outline-none focus:bg-white border focus:border-[#d4a373]"
        />
        <p className="text-[11px] text-[#706e6b] text-right">{note.length}/60</p>

        <div className="flex items-center justify-between mt-2">
          <span className="text-sm font-bold">Jumlah (maks 10)</span>
          <div className="flex items-center gap-3 bg-[#ebe8e3] rounded-full p-1">
            <button
              onClick={() => setQty(Math.max(1, qty - 1))}
              className="w-9 h-9 rounded-full bg-white font-bold"
              aria-label="kurangi"
            >
              −
            </button>
            <span className="font-bold w-6 text-center">{qty}</span>
            <button
              onClick={() => setQty(Math.min(10, qty + 1))}
              className="w-9 h-9 rounded-full bg-[#250f03] text-white font-bold"
              aria-label="tambah"
            >
              +
            </button>
          </div>
        </div>

        <button
          onClick={() => {
            addLine({
              menuId: menu.id,
              name: menu.name,
              basePrice: menu.price,
              temp: temp.name,
              milk: milk.name,
              milkAddon: milk.addon,
              tempAddon: temp.addon,
              note,
              qty,
            });
            onAdded();
          }}
          className="w-full mt-4 h-[52px] rounded-xl bg-[#3d2314] text-white font-bold flex items-center justify-between px-5"
        >
          <span>Tambah ke Pesanan</span>
          <span>{formatRupiah(total)}</span>
        </button>
      </div>
    </div>
  );
}

export default function OrderPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-sm">Memuat menu...</div>}>
      <OrderInner />
    </Suspense>
  );
}
