# Sambilan

**Sambilan** adalah aplikasi web full-stack untuk menghubungkan pencari kerja sambilan dengan pemberi kerja/proyek fleksibel (baik *onsite*, *hybrid*, maupun *remote*), dibangun menggunakan **Laravel for Go** dan **Inertia.js + React + TypeScript + Tailwind CSS**.

## Fitur Utama

- **Satu Akun, Dua Mode (`seeker` & `employer`)** — Pengguna reguler dapat melamar pekerjaan sebagai *Pencari Sambilan* atau membuka lowongan sebagai *Pemberi Sambilan* dari satu akun yang sama.
- **Eksplorasi & Manajemen Lowongan (Gig)** — Mendukung kategori lokal maupun digital dengan skema bayaran harian, per jam, atau proyek tetap.
- **Pelacakan Lamaran & Interview** — Memantau status lamaran (`pending`, `interview`, `accepted`, dll.), catatan pemberi kerja, dan jadwal wawancara.
- **Chat Real-Time** — Percakapan langsung antara pemberi sambilan dan pelamar menggunakan Laravel Reverb dan Laravel Echo.
- **Panel Super Admin** — Dashboard ringkasan, manajemen serta pembekuan (*suspend*) akun pengguna, moderasi lowongan, dan pengelolaan kategori.

## Teknologi

- **Backend:** Go 1.27, [Laravel for Go](https://laravel.com/go/docs) (`go.laravel.com`)
- **Frontend:** Inertia.js v3 (`@inertiajs/react`), React 19, TypeScript, Tailwind CSS v4, Radix UI
- **Real-time:** Laravel Reverb & Laravel Echo (`pusher-js`)
- **Database:** SQLite (driver aktif di `bootstrap/app.go`, mis. `DATABASE_URL=sqlite:storage/database.sqlite`)

## Menjalankan Secara Lokal

### Prasyarat

- Go `1.27` atau lebih baru
- Node.js (`^22.18.0 || ^24.11.0 || >=26.0.0`) dan `npm`

### Langkah Setup

1. **Salin file environment** (jika `.env` belum tersedia):

   ```bash
   cp .env.example .env
   ```

   Untuk penggunaan SQLite lokal, pastikan konfigurasi database di `.env` mengarah ke file SQLite:

   ```env
   DATABASE_URL=sqlite:storage/database.sqlite
   ```

2. **Generate application key** (jika `APP_KEY` masih kosong):

   ```bash
   go run . key:generate
   ```

3. **Install dependency frontend:**

   ```bash
   npm install
   ```

4. **Jalankan migrasi dan seeder database:**

   ```bash
   go run . migrate --seed
   ```

   > Jika ingin mereset database dari awal dan mengisi ulang seeder:
   >
   > ```bash
   > go run . migrate:fresh --seed
   > ```
   >
   > Atau jika migrasi sudah pernah dijalankan dan hanya perlu menjalankan seeder:
   >
   > ```bash
   > go run . db:seed
   > ```

   *(Jika CLI `laravel` terpasang, perintah `go run . <command>` di atas juga dapat dijalankan sebagai `laravel <command>`.)*

5. **Jalankan server development:**

   ```bash
   npm run dev
   ```

   Perintah ini menjalankan server Go (`air`), queue worker, Reverb WebSocket server, dan Vite dev server secara bersamaan. Buka aplikasi melalui `http://localhost:8000` (sesuai `APP_URL` pada `.env`).

---

## Informasi Test Login (Seeder)

Data akun pengujian berikut berasal dari `database/seeders/seeders.go`. Semua akun seeder sudah terverifikasi (`email_verified_at` terisi) dan menggunakan password yang sama: **`password`**.

Halaman login: **`/login`**

| Peran | Nama | Email | Password | Role / Mode Default | Halaman Tujuan Setelah Login |
| --- | --- | --- | --- | --- | --- |
| **Super Admin** | Super Admin Sambilan | `admin@sambilan.id` | `password` | `role: super_admin` (`active_mode: employer`) | `/admin/dashboard` |
| **Pemberi Sambilan (Employer)** | Raka Pratama | `employer@sambilan.id` | `password` | `role: user` (`active_mode: employer`) | `/employer/dashboard` |
| **Pencari Sambilan (Seeker)** | Sinta Maharani | `seeker@sambilan.id` | `password` | `role: user` (`active_mode: seeker`) | `/dashboard` |

### Ringkasan Data Bawaan Seeder

- **Super Admin (`admin@sambilan.id`)**
  - Memiliki akses penuh ke panel admin: `/admin/dashboard`, `/admin/users` (kelola & suspend akun), `/admin/gigs` (moderasi lowongan), dan `/admin/categories` (CRUD kategori).
- **Employer (`employer@sambilan.id`)**
  - Memiliki profil usaha **Kopi & Event Kemang** (*F&B & Event Organizer*, Jakarta Selatan).
  - Sudah memiliki **6 lowongan aktif** (onsite, hybrid, dan remote) di berbagai kategori serta **3 lamaran masuk** dari Sinta Maharani.
- **Seeker (`seeker@sambilan.id`)**
  - Berdomisili di Bandung dengan keahlian *Barista, Event Crew, Canva, Figma, Copywriting*.
  - Sudah memiliki **3 riwayat lamaran**:
    1. *Barista Part-Time Weekend (Kemang)* — status **`interview`** (sudah disertai jadwal interview dan ruang **chat aktif** bersama Raka Pratama).
    2. *Desain 12 Konten Carousel Instagram Brand Lokal* — status **`accepted`**.
    3. *Input & Rapikan 150 SKU Katalog Produk Marketplace* — status **`pending`**.
- **Kategori:** 8 kategori awal (`Event & Kru Lapangan`, `F&B & Barista`, `Kurir & Logistik Harian`, `Admin & Operasional`, `Desain Grafis & Konten`, `Web, IT & Data`, `Foto & Videografi`, dan `Tutor & Pengajar Privat`).

### Catatan Pengujian Login

- Pengguna reguler (`employer@sambilan.id` dan `seeker@sambilan.id`) dapat berpindah peran antara mode **Pencari Sambilan** dan **Pemberi Sambilan** kapan saja melalui fitur ganti mode.
- Form login (`/login`) menerapkan pembatasan percobaan (*rate limit*) maksimal **5 kali per menit** per kombinasi email dan alamat IP.

---

## Pengujian & Pemeriksaan Kode

```bash
# Jalankan seluruh unit & feature test Go
go test ./...

# Pemeriksaan statis Go
go vet ./...

# Typecheck TypeScript frontend
npm run types:check

# Lint & format check frontend
npm run check

# Build aset frontend produksi
npm run build
```

## Lisensi

Proyek ini menggunakan lisensi [MIT](LICENSE.md).
