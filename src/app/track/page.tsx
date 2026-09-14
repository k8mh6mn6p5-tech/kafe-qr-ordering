"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { QRCodeSVG } from "qrcode.react";
import BottomNav from "@/components/BottomNav";
import { formatRupiah } from "@/lib/format";
import { useStore } from "@/lib/store";

function TrackInner() {
  const params = useSearchParams();
  const id = params.get("id");
  const { orders } = useStore();
  const order = orders.find((o) => o.id === id) ?? orders[0];
  const [secs, setSecs] = useState(4 * 60 + 52);

  useEffect(() => {
    const i = setInterval(() => setSecs((s) => (s <= 0 ? 0 : s - 1)), 1000);
    return () => clearInterval(i);
  }, []);

  const mm = String(Math.floor(secs / 60)).padStart(2, "0");
  const ss = String(secs % 60).padStart(2, "0");

  if (!order) {
    return (
      <main className="min-h-screen flex items-center justify-center p-6 text-sm">
        Belum ada pesanan. <Link href="/order" className="underline font-bold ml-1">Pesan dulu</Link>
      </main>
    );
  }

  const qrValue = `KALA-COFFEE|${order.id}|MEJA-${order.table}|TOTAL-${order.total}`;

  return (
    <div className="min-h-screen bg-[#fcf9f4] pb-28">
      <header className="fixed top-0 inset-x-0 z-40 bg-[#fcf9f4]/90 backdrop-blur-xl border-b border-[#3d2314]/5">
        <div className="max-w-[480px] mx-auto px-4 h-16 flex items-center justify-between">
          <span className="font-bold">Kala Coffee • Meja {order.table}</span>
          <span className="text-[11px] px-2 py-1 rounded-full bg-[#ebe8e3]">Live POS Sync</span>
        </div>
      </header>

      <main className="max-w-[480px] mx-auto px-4 pt-20 flex flex-col gap-4">
        <div className="flex items-center justify-between bg-[#ffca98] text-[#2c1600] rounded-xl px-4 py-2.5 text-sm font-bold">
          <span>Menunggu Pembayaran</span>
          <span>
            Sisa {mm}:{ss}
          </span>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <p className="text-[11px] uppercase tracking-widest text-[#706e6b]">Total Tagihan • Order #{order.id}</p>
          <p className="text-2xl font-bold">{formatRupiah(order.total)}</p>
          <p className="text-[11px] text-[#706e6b]">NMID: ID102003928192 • QRIS NASIONAL</p>
          <div className="bg-[#f6f3ee] rounded-xl p-4 mt-3 flex flex-col items-center">
            <div className="bg-white p-3 rounded-lg shadow-sm">
              <QRCodeSVG value={qrValue} size={192} />
            </div>
            <p className="text-xs text-[#706e6b] mt-2">Scan via BCA • Mandiri • GoPay • OVO • Dana • ShopeePay</p>
            <button
              onClick={() => navigator.clipboard?.writeText(String(order.total))}
              className="mt-2 text-xs font-bold px-3 py-2 rounded-lg bg-[#ebe8e3]"
            >
              Salin Nominal
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <h3 className="font-bold mb-3">Live Kitchen Tracker</h3>
          <ol className="flex flex-col gap-3 text-sm">
            <li className="flex gap-3">
              <span className="w-8 h-8 rounded-full bg-[#003118] text-[#a3f4bb] flex items-center justify-center font-bold">
                ✓
              </span>
              <span>
                <b>Pembayaran Terverifikasi</b>
                <span className="block text-xs text-[#706e6b]">POS otomatis mendeteksi lunas via QRIS</span>
              </span>
            </li>
            <li className="flex gap-3">
              <span className="w-8 h-8 rounded-full bg-[#250f03] text-white flex items-center justify-center">
                <span className="material-symbols-outlined text-[18px]">coffee_maker</span>
              </span>
              <span>
                <b>Tiket terkirim ke Moka POS & KDS — Est. 6 mnt</b>
                <span className="block text-xs text-[#706e6b]">Sedang diseduh Barista Danu • Espresso Bar</span>
              </span>
            </li>
            <li className="flex gap-3 opacity-60">
              <span className="w-8 h-8 rounded-full bg-[#ebe8e3] flex items-center justify-center">
                <span className="material-symbols-outlined text-[18px]">table_restaurant</span>
              </span>
              <span>
                <b>Siap diantar ke Meja {order.table}</b>
                <span className="block text-xs">North Courtyard</span>
              </span>
            </li>
          </ol>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <h3 className="font-bold">Item Pesanan ({order.items.length})</h3>
          {order.items.map((it) => (
            <div key={it.key} className="flex justify-between text-sm py-2 border-b last:border-0">
              <span>
                {it.qty}x {it.name} <span className="text-[#706e6b]">({it.temp}, {it.milk})</span>
              </span>
              <b>{formatRupiah(it.unitPrice * it.qty)}</b>
            </div>
          ))}
          <div className="text-sm text-[#706e6b] mt-2">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{formatRupiah(order.subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Service + PB1</span>
              <span>{formatRupiah(order.service + order.tax)}</span>
            </div>
            <div className="flex justify-between font-bold text-black text-base mt-1">
              <span>Total Akhir</span>
              <span>{formatRupiah(order.total)}</span>
            </div>
          </div>
        </div>

        <Link
          href="/order"
          className="h-12 rounded-xl bg-[#f6f3ee] font-bold text-sm flex items-center justify-center"
        >
          Kembali ke Menu
        </Link>
      </main>
      <BottomNav />
    </div>
  );
}

export default function TrackPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-sm">Memuat tracker...</div>}>
      <TrackInner />
    </Suspense>
  );
}
