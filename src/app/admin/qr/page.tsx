"use client";

import { useState } from "react";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import { TABLES } from "@/lib/data";

export default function QrPage() {
  const [base, setBase] = useState("http://localhost:3000");
  return (
    <main className="min-h-screen bg-[#fcf9f4] p-6">
      <div className="max-w-5xl mx-auto">
        <Link href="/admin" className="text-xs font-bold underline text-[#7d562d]">
          ← Kembali ke Admin
        </Link>
        <h1 className="text-2xl font-bold mt-2">QR Code per Meja</h1>
        <p className="text-sm text-[#706e6b]">
          Tempel di setiap meja. Scan mengarah ke <code>/order?meja=XX</code>. Ganti base URL dengan domain kafe
          kamu saat deploy.
        </p>
        <label className="block text-xs font-bold mt-4 mb-1">Base URL publik (mis. https://kala-coffee.vercel.app)</label>
        <input
          value={base}
          onChange={(e) => setBase(e.target.value.replace(/\/$/, ""))}
          className="w-full max-w-xl h-11 px-3 rounded-xl bg-white border border-[#3d2314]/15 text-sm"
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-6">
          {TABLES.map((t) => {
            const url = `${base}/order?meja=${t.no}`;
            return (
              <div key={t.no} className="bg-white rounded-xl p-4 shadow-sm flex flex-col items-center text-center">
                <p className="font-bold">Meja {t.no}</p>
                <p className="text-[11px] text-[#706e6b]">{t.zone}</p>
                <div className="my-2 bg-white p-2 border rounded-lg">
                  <QRCodeSVG value={url} size={128} />
                </div>
                <p className="text-[10px] break-all text-[#706e6b]">{url}</p>
                <button
                  onClick={() => window.print()}
                  className="mt-2 text-[11px] font-bold px-3 py-1.5 rounded-lg bg-[#f6f3ee]"
                >
                  Print
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
