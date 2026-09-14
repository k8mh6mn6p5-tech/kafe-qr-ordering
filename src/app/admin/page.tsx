"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import { formatRupiah } from "@/lib/format";
import { TABLES } from "@/lib/data";

export default function AdminPage() {
  const { orders, updateStatus } = useStore();
  const revenue = orders.reduce((a, o) => a + o.total, 0) + 8420000;
  const activeCount = orders.filter((o) => o.status === "brewing").length + 3;

  return (
    <div className="min-h-screen bg-[#fcf9f4]">
      <header className="border-b bg-[#fcf9f4]/90 backdrop-blur sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div>
            <p className="font-bold">Kala Coffee Roastery</p>
            <p className="text-[11px] text-[#706e6b] uppercase tracking-widest">Admin Console</p>
          </div>
          <div className="flex gap-2">
            <Link href="/admin/menu" className="text-xs font-bold px-3 py-2 rounded-lg bg-[#ffca98] text-[#2c1600]">
              Kelola Menu
            </Link>
            <Link href="/" className="text-xs font-bold px-3 py-2 rounded-lg bg-[#f6f3ee]">
              Halaman Tamu
            </Link>
            <Link href="/admin/qr" className="text-xs font-bold px-3 py-2 rounded-lg bg-[#3d2314] text-white">
              QR Meja
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6 flex flex-col gap-6">
        <div>
          <p className="text-[11px] font-bold text-[#7d562d] uppercase tracking-widest">
            Floor & Roastery Active • Batch #R-489
          </p>
          <h1 className="text-2xl font-bold">Pusat Komando Operasional</h1>
          <p className="text-sm text-[#706e6b]">Sinkronisasi QR Diners, Roasting Bar, dan POS</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-xl shadow-sm">
            <p className="text-[11px] uppercase text-[#706e6b]">Pendapatan Hari Ini</p>
            <p className="text-2xl font-bold">{formatRupiah(revenue)}</p>
            <p className="text-xs text-[#2a7b4c] font-bold mt-1">+14.2% vs kemarin • 142 struk QR</p>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-sm">
            <p className="text-[11px] uppercase text-[#706e6b]">Pesanan Aktif QR</p>
            <p className="text-2xl font-bold">{18 + orders.length} orderan</p>
            <p className="text-xs mt-1">4 Brew • 12 Selesai • 2 Kasir</p>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-sm">
            <p className="text-[11px] uppercase text-[#706e6b]">Okupansi Meja (78%)</p>
            <p className="text-2xl font-bold">14/18</p>
            <div className="h-2 bg-[#f6f3ee] rounded-full mt-2">
              <div className="h-full w-[78%] bg-[#7d562d] rounded-full" />
            </div>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-sm">
            <p className="text-[11px] uppercase text-[#706e6b]">Rata-rata Sajian</p>
            <p className="text-2xl font-bold">6.4 mnt/order</p>
            <p className="text-xs text-[#2a7b4c] font-bold mt-1">Target &lt;8.0 m Optimal</p>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-8 bg-white p-5 rounded-xl shadow-sm">
            <h2 className="font-bold">Status Meja Dine-In</h2>
            <p className="text-xs text-[#706e6b] mb-3">Klik nomor meja untuk buka sebagai tamu</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {TABLES.slice(0, 8).map((t) => {
                const order = orders.find((o) => o.table === t.no);
                return (
                  <Link
                    key={t.no}
                    href={`/order?meja=${t.no}`}
                    className="p-3 rounded-xl bg-[#f6f3ee] hover:bg-[#ebe8e3]"
                  >
                    <p className="font-bold">Meja {t.no}</p>
                    <p className="text-[11px] text-[#706e6b]">{t.zone}</p>
                    <p className="font-bold text-sm mt-2">
                      {order ? formatRupiah(order.total) : "Kosong • Bersih"}
                    </p>
                    <p className="text-[11px] text-[#7d562d] font-bold">
                      {order ? `#${order.id} • ${order.status}` : "Siap diduduki"}
                    </p>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="xl:col-span-4 flex flex-col gap-4">
            <div className="bg-white p-5 rounded-xl shadow-sm">
              <h3 className="font-bold mb-3">Antrean Barista & Dapur ({orders.length})</h3>
              {orders.length === 0 && (
                <p className="text-xs text-[#706e6b]">
                  Belum ada order dari web. Contoh statis: #KALA-2081 Meja 12 (Flat White + Croissant) sedang
                  diseduh Barista Danu.
                </p>
              )}
              <div className="flex flex-col gap-3">
                {orders.map((o) => (
                  <div key={o.id} className="p-3 rounded-xl bg-[#f6f3ee]">
                    <div className="flex justify-between text-sm font-bold">
                      <span>#{o.id} • Meja {o.table}</span>
                      <span>{formatRupiah(o.total)}</span>
                    </div>
                    <p className="text-xs text-[#706e6b]">
                      {o.items.map((i) => `${i.qty}x ${i.name}`).join(", ")}
                    </p>
                    <div className="flex gap-2 mt-2">
                      {(["brewing", "ready", "served", "paid"] as const).map((s) => (
                        <button
                          key={s}
                          onClick={() => updateStatus(o.id, s)}
                          className={`text-[11px] font-bold px-2 py-1 rounded-full ${
                            o.status === s ? "bg-[#3d2314] text-white" : "bg-white"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl shadow-sm">
              <h3 className="font-bold text-[#c84b31]">Peringatan Bahan Kritis</h3>
              <p className="text-sm mt-1">
                <b>Flores Bajawa 1.8 kg</b> — estimasi habis 16:30. Jadwalkan roasting sebelum shift sore.
              </p>
              <div className="text-xs text-[#706e6b] mt-2">
                <p>House Blend 14.2 kg (Aman)</p>
                <p>Oatside 28 karton (Aman)</p>
                <p>Croissant dough 8 pcs (Sisa shift)</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
