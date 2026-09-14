"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import BottomNav from "@/components/BottomNav";
import { calcTotals, formatRupiah } from "@/lib/format";
import { useStore } from "@/lib/store";

export default function CartPage() {
  const { table, cart, incQty, decQty, subtotal, cartCount, payment, setPayment, placeOrder } = useStore();
  const router = useRouter();
  const t = calcTotals(subtotal);

  const checkout = () => {
    const order = placeOrder();
    if (order) router.push(`/track?id=${order.id}`);
  };

  return (
    <div className="min-h-screen bg-[#fcf9f4] pb-40">
      <header className="fixed top-0 inset-x-0 z-40 bg-[#fcf9f4]/90 backdrop-blur-xl border-b border-[#3d2314]/5">
        <div className="max-w-[480px] mx-auto px-4 h-16 flex items-center justify-between">
          <div>
            <h1 className="font-bold text-[#250f03]">Payment Checkout</h1>
            <p className="text-[11px] text-[#7d562d]">Table {table} • North Courtyard</p>
          </div>
          <Link href="/order" className="text-xs font-bold text-[#7d562d] underline">
            + Tambah Menu
          </Link>
        </div>
      </header>

      <main className="max-w-[480px] mx-auto px-4 pt-20 flex flex-col gap-4">
        <h2 className="font-bold">Daftar Pesanan ({cartCount})</h2>
        {cart.length === 0 && (
          <div className="bg-white rounded-xl p-6 text-center text-sm text-[#706e6b]">
            Keranjang kosong. <Link href="/order" className="font-bold text-[#7d562d] underline">Lihat menu</Link>
          </div>
        )}
        {cart.map((c) => (
          <div key={c.key} className="bg-white rounded-xl p-3 shadow-sm">
            <div className="flex justify-between gap-2">
              <div className="min-w-0">
                <h3 className="font-bold truncate">{c.name}</h3>
                <p className="text-xs text-[#706e6b]">
                  {c.temp} • {c.milk} {c.milkAddon > 0 && `(+${formatRupiah(c.milkAddon)})`}
                </p>
                {c.note && <p className="text-xs italic text-[#706e6b]">&quot;{c.note}&quot;</p>}
              </div>
              <span className="font-bold whitespace-nowrap">{formatRupiah(c.unitPrice * c.qty)}</span>
            </div>
            <div className="flex items-center justify-between mt-2">
              <span className="text-[11px] text-[#82746e]">Dasar {formatRupiah(c.basePrice)}</span>
              <div className="flex items-center gap-2 bg-[#f6f3ee] rounded-full p-1">
                <button
                  onClick={() => decQty(c.key)}
                  className="w-8 h-8 rounded-full bg-white text-[#c84b31] font-bold"
                  aria-label="hapus"
                >
                  −
                </button>
                <span className="font-bold w-5 text-center text-sm">{c.qty}</span>
                <button
                  onClick={() => incQty(c.key)}
                  className="w-8 h-8 rounded-full bg-[#250f03] text-white font-bold"
                  aria-label="tambah"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        ))}

        {cart.length > 0 && (
          <>
            <section className="bg-white rounded-xl p-4 shadow-sm">
              <h3 className="font-bold mb-2">Rincian Pembayaran</h3>
              <div className="text-sm flex justify-between py-1 text-[#50443f]">
                <span>Subtotal</span>
                <span className="font-bold text-black">{formatRupiah(t.subtotal)}</span>
              </div>
              <div className="text-sm flex justify-between py-1 text-[#50443f]">
                <span>Service 5%</span>
                <span className="font-bold text-black">{formatRupiah(t.service)}</span>
              </div>
              <div className="text-sm flex justify-between py-1 text-[#50443f]">
                <span>Pajak Resto (PB1) 10%</span>
                <span className="font-bold text-black">{formatRupiah(t.tax)}</span>
              </div>
              <div className="border-t mt-2 pt-2 flex justify-between font-bold text-lg">
                <span>Total Bersih</span>
                <span>{formatRupiah(t.total)}</span>
              </div>
            </section>

            <section className="flex flex-col gap-2">
              <h3 className="font-bold">Metode Pembayaran</h3>
              {[
                { id: "qris", name: "QRIS", desc: "Bebas admin • semua bank & e-wallet" },
                { id: "gopay", name: "GoPay", desc: "Integrasi satu ketukan" },
                { id: "ovo", name: "ShopeePay / OVO", desc: "Notifikasi dompet digital" },
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => setPayment(m.id)}
                  className={`text-left rounded-xl p-3 shadow-sm flex items-center gap-3 ${
                    payment === m.id ? "bg-[#ebe8e3] border-2 border-[#3d2314]" : "bg-white"
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full ${payment === m.id ? "bg-[#250f03]" : "bg-[#ebe8e3]"}`}
                  />
                  <span>
                    <span className="block font-bold text-sm">{m.name}</span>
                    <span className="block text-xs text-[#706e6b]">{m.desc}</span>
                  </span>
                </button>
              ))}
            </section>
          </>
        )}
      </main>

      {cart.length > 0 && (
        <div className="fixed bottom-16 inset-x-0 z-40">
          <div className="max-w-[480px] mx-auto px-4">
            <button
              onClick={checkout}
              className="w-full h-[52px] rounded-xl bg-[#2a7b4c] text-white font-bold flex items-center justify-center gap-2 shadow-lg"
            >
              Bayar Sekarang • {formatRupiah(t.total)}
            </button>
          </div>
        </div>
      )}
      <BottomNav />
    </div>
  );
}
