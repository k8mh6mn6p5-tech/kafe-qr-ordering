"use client";

import { useState } from "react";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { formatRupiah } from "@/lib/format";
import type { MenuItem } from "@/lib/data";

const CATS = ["Specialty Coffee", "Artisanal Pastry", "Brunch"] as const;

const empty: MenuItem = {
  id: "",
  name: "",
  desc: "",
  price: 0,
  category: "Specialty Coffee",
  available: true,
};

function slug(s: string) {
  return (
    s
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
      .slice(0, 40) || `menu-${Date.now()}`
  );
}

export default function AdminMenuPage() {
  const { menus, upsertMenu, removeMenu, toggleMenu, resetMenus } = useStore();
  const [form, setForm] = useState<MenuItem>(empty);
  const [editing, setEditing] = useState<string | null>(null);

  const startEdit = (m: MenuItem) => {
    setEditing(m.id);
    setForm({ ...m });
  };

  const save = () => {
    if (!form.name.trim() || form.price <= 0) {
      alert("Nama dan harga (>0) wajib diisi.");
      return;
    }
    const item: MenuItem = {
      ...form,
      id: editing ?? slug(form.name),
      tag: form.tag?.trim() ? form.tag.trim() : undefined,
      tagKind: form.available ? form.tagKind ?? "best" : "soldout",
    };
    upsertMenu(item);
    setForm(empty);
    setEditing(null);
  };

  return (
    <div className="min-h-screen bg-[#fcf9f4]">
      <header className="border-b bg-[#fcf9f4]/90 backdrop-blur sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div>
            <p className="font-bold">Kala Coffee Roastery</p>
            <p className="text-[11px] text-[#706e6b] uppercase tracking-widest">Kelola Menu</p>
          </div>
          <div className="flex gap-2">
            <Link href="/admin" className="text-xs font-bold px-3 py-2 rounded-lg bg-[#f6f3ee]">
              Dashboard
            </Link>
            <Link href="/order" className="text-xs font-bold px-3 py-2 rounded-lg bg-[#3d2314] text-white">
              Lihat Menu Tamu
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Form tambah / edit */}
        <section className="bg-white p-5 rounded-xl shadow-sm h-fit">
          <h2 className="font-bold">{editing ? "Edit Menu" : "Tambah Menu"}</h2>
          <div className="flex flex-col gap-3 mt-3 text-sm">
            <label className="flex flex-col gap-1">
              <span className="text-xs font-bold">Nama</span>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Cth: Kopi Susu Gula Aren"
                className="h-11 px-3 rounded-xl bg-[#f6f3ee] outline-none focus:bg-white border focus:border-[#d4a373]"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-xs font-bold">Deskripsi</span>
              <input
                value={form.desc}
                onChange={(e) => setForm({ ...form, desc: e.target.value })}
                placeholder="Deskripsi singkat"
                className="h-11 px-3 rounded-xl bg-[#f6f3ee] outline-none focus:bg-white border focus:border-[#d4a373]"
              />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1">
                <span className="text-xs font-bold">Harga (Rp)</span>
                <input
                  type="number"
                  min={0}
                  value={form.price || ""}
                  onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                  placeholder="38000"
                  className="h-11 px-3 rounded-xl bg-[#f6f3ee] outline-none focus:bg-white border focus:border-[#d4a373]"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-xs font-bold">Kategori</span>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value as MenuItem["category"] })}
                  className="h-11 px-3 rounded-xl bg-[#f6f3ee] outline-none border"
                >
                  {CATS.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>
            </div>
            <label className="flex flex-col gap-1">
              <span className="text-xs font-bold">Label (opsional, cth: Best Seller)</span>
              <input
                value={form.tag ?? ""}
                onChange={(e) => setForm({ ...form, tag: e.target.value })}
                className="h-11 px-3 rounded-xl bg-[#f6f3ee] outline-none focus:bg-white border focus:border-[#d4a373]"
              />
            </label>
            <label className="flex items-center gap-2 text-sm font-bold">
              <input
                type="checkbox"
                checked={form.available}
                onChange={(e) => setForm({ ...form, available: e.target.checked })}
                className="w-4 h-4"
              />
              Tersedia dijual
            </label>
            <div className="flex gap-2">
              <button
                onClick={save}
                className="flex-1 h-11 rounded-xl bg-[#3d2314] text-white text-sm font-bold"
              >
                {editing ? "Simpan Perubahan" : "Tambah Menu"}
              </button>
              {editing && (
                <button
                  onClick={() => {
                    setEditing(null);
                    setForm(empty);
                  }}
                  className="h-11 px-4 rounded-xl bg-[#f6f3ee] text-sm font-bold"
                >
                  Batal
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Daftar menu */}
        <section className="lg:col-span-2 bg-white p-5 rounded-xl shadow-sm h-fit">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold">Daftar Menu ({menus.length})</h2>
            <button
              onClick={() => {
                if (confirm("Kembalikan ke 4 menu contoh bawaan?")) resetMenus();
              }}
              className="text-xs font-bold px-3 py-2 rounded-lg bg-[#f6f3ee]"
            >
              Reset contoh
            </button>
          </div>
          <div className="flex flex-col gap-2">
            {menus.map((m) => (
              <div
                key={m.id}
                className={`p-3 rounded-xl flex items-center justify-between gap-3 ${
                  m.available ? "bg-[#f6f3ee]" : "bg-[#f6f3ee] opacity-60"
                }`}
              >
                <div className="min-w-0">
                  <p className="font-bold text-sm truncate">
                    {m.name}{" "}
                    <span className="text-[10px] font-bold text-[#7d562d] uppercase">• {m.category}</span>
                  </p>
                  <p className="text-xs text-[#706e6b] truncate">{m.desc}</p>
                  <p className="text-sm font-bold mt-0.5">
                    {formatRupiah(m.price)}{" "}
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                        m.available ? "bg-[#a3f4bb] text-[#00522c]" : "bg-[#ba1a1a] text-white"
                      }`}
                    >
                      {m.available ? "Tersedia" : "Habis"}
                    </span>
                  </p>
                </div>
                <div className="flex gap-1.5 shrink-0">
                  <button
                    onClick={() => toggleMenu(m.id)}
                    title={m.available ? "Tandai habis" : "Tandai tersedia"}
                    className="h-9 px-3 rounded-lg bg-white text-xs font-bold border"
                  >
                    {m.available ? "86-kan" : "Aktifkan"}
                  </button>
                  <button
                    onClick={() => startEdit(m)}
                    className="h-9 px-3 rounded-lg bg-white text-xs font-bold border"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(`Hapus "${m.name}"?`)) removeMenu(m.id);
                    }}
                    className="h-9 w-9 rounded-lg bg-[#ba1a1a] text-white text-sm font-bold"
                    title="Hapus"
                  >
                    ×
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
