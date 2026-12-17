# Panduan Pemasangan Supabase & Hosting — INVENTORY REMPAH

Aplikasi **INVENTORY REMPAH** mendukung dua mode operasi yang otomatis aktif sesuai konfigurasi `.env`:
1. **Mode Cloud Supabase (Produksi / Multi-Perangkat)** — Menggunakan Supabase PostgreSQL, Supabase Auth, dan Row Level Security (RLS).
2. **Mode Lokal SQLite + Express (Localhost Siap Pakai)** — Aktif otomatis bila variabel `VITE_SUPABASE_URL` belum diisi, sehingga aplikasi langsung berjalan penuh tanpa hambatan di localhost.

---

## 1. Setup Proyek Supabase

1. Buat proyek baru di [supabase.com](https://supabase.com) dan pilih region terdekat (mis. Singapore `ap-southeast-1`).
2. Buka **SQL Editor** di dashboard Supabase, lalu jalankan file migrasi secara berurutan:
   - `supabase/migrations/001_schema_and_indexes.sql`
   - `supabase/migrations/002_functions_and_triggers.sql`
   - `supabase/migrations/003_rls_policies.sql`
   - `supabase/migrations/004_seed_data.sql`
3. Buka **Authentication → Users** di dashboard Supabase, buat akun Owner pertama, lalu hubungkan `auth_user_id` ke tabel `public.karyawan` dengan `role = 'owner'`.
4. Salin kredensial dari **Project Settings → API** dan isi pada `.env` (atau menu Secrets hosting):
   ```env
   VITE_SUPABASE_URL="https://xxxx.supabase.co"
   VITE_SUPABASE_ANON_KEY="eyJhbGciOi..."
   SUPABASE_SERVICE_ROLE_KEY="eyJhbGciOi..."
   ```

## 2. Pengaturan Scanner Barcode & WhatsApp

- **Kamera HP/Tablet**: Pastikan aplikasi diakses melalui `https://` (atau `http://localhost`) agar izin kamera browser aktif.
- **Scanner USB / Bluetooth**: Gunakan mode HID (Keyboard Wedge) dengan akhiran `Enter`. Arahkan kursor ke kolom scan atau aktifkan mode dengar otomatis pada halaman **Scan Barang Keluar**.
- **Berbagi Slip Gaji via WhatsApp**: Slip gaji diunduh sebagai file PDF profesional, dan tombol **Bagikan ke WhatsApp** membuka tautan pribadi `wa.me/<nomor_karyawan>` dengan ringkasan periode (tanpa mengirim ke grup).

## 3. Deploy ke Hosting

1. Jalankan `npm install` dan `npm run build`.
2. Set variabel lingkungan (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `SESSION_SECRET`).
3. Jalankan server dengan `npm run start`.
