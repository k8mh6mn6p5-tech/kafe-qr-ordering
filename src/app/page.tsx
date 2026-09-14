import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fcf9f4] flex items-center justify-center p-6">
      <div className="w-full max-w-[480px] bg-white rounded-2xl p-6 shadow-sm border border-[#3d2314]/10">
        <p className="text-xs font-bold tracking-widest text-[#7d562d] uppercase">Kala Coffee • Roastery & Bar</p>
        <h1 className="text-2xl font-bold text-[#250f03] mt-1">QR Dine-In Ordering</h1>
        <p className="text-sm text-[#706e6b] mt-2">
          Prototype dari ZIP sudah dijadikan web fungsional: pilih meja → pesan → bayar QRIS → lacak dapur →
          dashboard admin.
        </p>
        <div className="grid gap-2 mt-5">
          <Link
            href="/order?meja=12"
            className="h-12 rounded-xl bg-[#3d2314] text-white font-semibold flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined">qr_code_scanner</span> Buka sebagai Tamu Meja 12
          </Link>
          <Link
            href="/order"
            className="h-12 rounded-xl bg-[#f6f3ee] text-[#3d2314] font-semibold flex items-center justify-center gap-2 border border-[#3d2314]/10"
          >
            <span className="material-symbols-outlined">table_restaurant</span> Pilih Meja Dulu
          </Link>
          <Link
            href="/admin"
            className="h-12 rounded-xl bg-white text-[#3d2314] font-semibold flex items-center justify-center gap-2 border border-[#3d2314]/15"
          >
            <span className="material-symbols-outlined">dashboard</span> Dashboard Admin Operasional
          </Link>
          <Link href="/admin/qr" className="text-center text-xs font-semibold text-[#7d562d] mt-1 underline">
            Cetak / unduh QR semua meja
          </Link>
        </div>
        <p className="text-[11px] text-[#706e6b] mt-4">
          Cara pakai: setiap meja tempel QR berisi URL <code>/order?meja=XX</code>. Contoh:{" "}
          <code>/order?meja=7</code>.
        </p>
      </div>
    </main>
  );
}
