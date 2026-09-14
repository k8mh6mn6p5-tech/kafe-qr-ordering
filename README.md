# Kala Coffee — QR Dine-In Ordering (Next.js + Supabase-ready)

Hasil konversi 5 layar Stitch ZIP (`stitch_qr_dine_in_ordering_system.zip`) menjadi web fungsional.

## Alur
- `/` — landing: masuk sebagai tamu Meja 12 / pilih meja / admin
- `/order?meja=12` — 01 katalog menu + 02 kustomisasi (suhu, susu, catatan, qty)
- `/cart` — 03 review + rincian (service 5% + PB1 10%) + metode bayar
- `/track?id=KALA-xxxx` — 04 QRIS + countdown + kitchen tracker
- `/admin` — dashboard operasional (KPI, meja, antrean, stok)
- `/admin/qr` — cetak QR per meja (`/order?meja=XX`)

## Jalan lokal
```bash
cd ~/kafe-qr-ordering
npm install
npm run dev
# buka http://localhost:3000/order?meja=12
```

## Supabase (opsional, saat ini data jalan lokal via localStorage)
1. Buat project di supabase.com
2. SQL Editor → jalankan `supabase/schema.sql`
3. Copy `.env.example` ke `.env.local`, isi URL + anon key
4. Aplikasi otomatis memakai Supabase jika env tersedia (helper di `src/lib/supabase.ts`).

## Ganti data kafe
- Edit `src/lib/data.ts` (MENUS, TABLES, MILK_OPTIONS)
- Harga & pajak di `src/lib/format.ts` (`calcTotals`)
- Warna/brand di `src/app/globals.css` (@theme)

## Deploy
- Vercel: import folder ini → framework Next.js → set env → deploy
- Lalu update Base URL di `/admin/qr` dan cetak ulang QR meja.
