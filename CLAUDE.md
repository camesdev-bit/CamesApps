# CLAUDE.md — Call CamesApps

Marketplace aplikasi Android (APK) dengan brand sendiri, seperti Play Store versi ringan.
Developer upload APK, admin approve, user browse dan download tanpa login.
Bahasa antarmuka: **Indonesia**. Bahasa kode, nama variabel, dan komentar: **Inggris**.

---

## 1. Keputusan Final (jangan diubah tanpa tanya)

- **Platform app:** khusus Android (`.apk`)
- **Framework:** Next.js (App Router) + TypeScript + Tailwind CSS
- **Hosting:** Vercel
- **Penyimpanan APK:** GitHub Releases
- **Metadata app:** file JSON di repo GitHub (tanpa database)
- **Tanpa fitur:** rating, review, akun user biasa, database SQL/NoSQL
- **Login developer:** GitHub OAuth saja
- **Login admin:** Google dulu, lalu GitHub (dua tahap, dua-duanya wajib lolos)
- **Halaman admin:** `/CAINDEX` (bukan `/admin`), API di `/api/caindex/*`
- **Desain:** clean, minimalis, liquid glass

---

## 2. Arsitektur

Tiga repo GitHub (jangan digabung, ini keputusan keamanan):

| Repo | Isi | Visibilitas |
|---|---|---|
| `cames-web` | Kode Next.js (repo ini) | Private/Public bebas |
| `cames-data` | JSON metadata + gambar ikon/screenshot kecil | Private |
| `cames-storage` | Hanya GitHub Releases berisi APK, tanpa kode | Public |

Alasan `cames-storage` terpisah: token upload sementara hanya diberi akses ke repo ini, jadi kalau bocor tidak bisa mengubah kode atau metadata.

### Struktur data (`cames-data`)

```
apps/
  <slug>/
    app.json
    icon.png
    screenshots/1.png ... 8.png
```

Contoh `app.json`:

```json
{
  "slug": "contoh-app",
  "name": "Contoh App",
  "shortDescription": "Maks 80 karakter",
  "description": "Deskripsi panjang (markdown aman)",
  "category": "game",
  "developer": { "githubId": 12345, "githubUsername": "dev123" },
  "version": "1.0.0",
  "versionCode": 1,
  "minAndroid": "8.0",
  "packageName": "com.contoh.app",
  "sizeBytes": 52428800,
  "sha256": "...",
  "release": { "tag": "contoh-app-v1.0.0", "assetId": 123456789, "assetName": "contoh-app-1.0.0.apk" },
  "status": "pending",
  "createdAt": "ISO-8601",
  "updatedAt": "ISO-8601"
}
```

`status`: `pending` | `approved` | `rejected` | `suspended`.
Hanya `approved` yang tampil publik.

---

## 3. Alur Utama

### 3.1 Upload (developer)
1. Developer login GitHub di `/developer`.
2. Isi form: nama, deskripsi, kategori, versi, ikon, screenshot (2–8), file APK.
3. Server validasi input (zod), cek kuota developer, lalu buat **draft release** di `cames-storage` (draft = tidak terlihat publik).
4. Server membuat token sementara (GitHub App installation token, scope hanya `cames-storage`, kadaluarsa ≤ 1 jam) dan mengirim `upload_url` ke browser.
5. Browser upload APK langsung ke GitHub (tidak lewat Vercel, karena batas request body Vercel ±4,5 MB).
6. Setelah selesai, browser memanggil `/api/developer/finalize`. Server menghitung/verifikasi `sha256` dan ukuran, lalu menulis `app.json` dengan `status: "pending"`.

> **Verifikasi di tahap upload:** pastikan upload langsung dari browser ke `uploads.github.com` lolos CORS. Kalau tidak, fallback: developer menempel link GitHub Release miliknya sendiri, dan server mengunduh header + hash untuk validasi. Jangan lanjut tahap berikutnya sebelum jalur ini terbukti jalan.

### 3.2 Moderasi (admin)
1. Admin buka `/CAINDEX`, login dua tahap (lihat bagian 4).
2. Dashboard menampilkan antrean `pending` (nama, developer, ukuran, sha256, packageName, screenshot).
3. Aksi: **Approve** (publish draft release + set `approved`), **Reject** (hapus draft + alasan), **Suspend** (set `suspended`, release tetap ada tapi tombol download hilang).
4. Setiap aksi tercatat di `audit/YYYY-MM.jsonl` di `cames-data` (siapa, kapan, aksi, slug).

### 3.3 Download (user)
- User tidak perlu login.
- Tombol download mengarah ke `/dl/<slug>` (route handler). Handler cek `status === "approved"`, lalu redirect 302 ke URL asset GitHub Release.
- Jumlah unduhan (opsional) bisa dibaca dari field `download_count` pada asset GitHub API, ditampilkan di halaman detail. Jangan buat database hanya untuk ini.

### 3.4 Pembaruan versi
Developer bisa upload versi baru untuk app miliknya. Versi baru masuk `pending` lagi; versi lama tetap tayang sampai yang baru di-approve.

---

## 4. Autentikasi

Pakai **Auth.js (NextAuth v5)**.

### Developer
- Provider: GitHub saja.
- Hanya bisa akses `/developer/*` dan app miliknya (cek `githubId`, bukan username, karena username bisa berubah).

### Admin (`/CAINDEX`)
Dua tahap, berurutan:
1. Login **Google** → server cek email ada di `ADMIN_GOOGLE_EMAILS`.
2. Login **GitHub** → server cek `githubId` ada di `ADMIN_GITHUB_IDS`.
3. Session admin baru sah kalau kedua tahap selesai dan keduanya lolos. Simpan flag `adminStage: 0 | 1 | 2` di session JWT; hanya `2` yang boleh masuk.
4. Gagal di tahap mana pun → hapus session, tampilkan pesan generik (jangan bocorkan tahap mana yang gagal).

Aturan keras:
- Middleware menjaga `/CAINDEX/*` dan `/api/caindex/*`. Pengecekan **wajib di server**, jangan hanya menyembunyikan tombol di UI.
- Setiap route handler admin mengecek ulang `adminStage === 2` (defense in depth).
- Cookie `httpOnly`, `secure`, `sameSite=lax`. Masa berlaku session admin maks **8 jam**.
- `/caindex` (huruf kecil) → tampilkan 404 yang sama dengan halaman lain, jangan redirect.
- Halaman `/CAINDEX/*`: `robots: noindex, nofollow`, tidak masuk sitemap, tidak ada link menuju ke sana dari UI publik.
- Rate limit login dan API admin.

---

## 5. Keamanan

- **Semua secret hanya di environment variable Vercel.** Tidak boleh ada di kode, log, atau respons ke browser (kecuali token upload sementara di 3.1).
- Validasi semua input dengan **zod** di server: panjang teks, tipe file, ukuran maksimum APK (default 500 MB, bisa diatur lewat env), jumlah gambar, ukuran gambar (maks 2 MB tiap gambar).
- Verifikasi file APK: ekstensi `.apk`, magic bytes ZIP (`PK\x03\x04`), ukuran sesuai, hitung `sha256`. Ekstrak `packageName` dan `versionCode` dari `AndroidManifest.xml` kalau memungkinkan; tolak kalau `packageName` sudah dimiliki developer lain.
- Escape/sanitasi semua teks buatan developer sebelum ditampilkan (deskripsi bisa markdown, tetapi HTML mentah dilarang).
- Kuota: maks 5 upload `pending` sekaligus per developer, maks 10 upload per hari.
- Header keamanan: CSP, `X-Content-Type-Options`, `Referrer-Policy`, `frame-ancestors 'none'`.
- Sediakan halaman: **Syarat Developer**, **Kebijakan Privasi**, **Laporkan App** (form sederhana yang membuat Issue di repo privat atau mengirim email ke admin). Developer wajib menyetujui syarat sebelum upload pertama.
- Peringatan di halaman download: app dari pihak ketiga, instal dengan risiko sendiri.
- Ingat: moderasi manual **bukan** pemindaian malware. Catat sebagai keterbatasan, dan siapkan titik integrasi untuk scanner (mis. VirusTotal) di tahap lanjutan.

---

## 6. Halaman & Rute

Publik:
- `/` beranda (app unggulan, terbaru, kategori)
- `/kategori/[slug]`
- `/cari?q=`
- `/app/[slug]` detail (ikon, screenshot, deskripsi, versi, ukuran, sha256, developer, tombol Download)
- `/dl/[slug]` redirect download
- `/developer/[githubUsername]` profil developer (list app approved)
- `/syarat`, `/privasi`, `/lapor`

Developer (login GitHub):
- `/developer` dashboard (app saya + status)
- `/developer/upload`, `/developer/app/[slug]/edit`

Admin (login dua tahap):
- `/CAINDEX/login`, `/CAINDEX` (antrean), `/CAINDEX/apps` (semua app), `/CAINDEX/audit`

Pencarian: client-side (Fuse.js) dari indeks JSON ringan yang dibuat server dan di-cache. Tanpa database.

Data dibaca dari `cames-data` lewat GitHub API dengan ISR (`revalidate` 60 detik) dan `revalidateTag` saat admin mengubah status.

---

## 7. Desain: Clean, Minimalis, Liquid Glass

**Prinsip:** banyak ruang kosong, hierarki jelas, satu warna aksen, tidak ramai.

- **Tipografi:** Inter atau Geist. Judul tebal-ringan kontras, body 16px, line-height lega.
- **Warna:** netral (putih/abu sangat muda, hitam pekat untuk mode gelap) + satu aksen (usulan: biru-ungu lembut). Definisikan sebagai CSS variables, bukan hard-code.
- **Liquid glass** untuk navbar, kartu app, modal, dan dropdown:
  - `backdrop-filter: blur(20–28px) saturate(150%)`
  - background semi-transparan (`rgba` 40–60%)
  - border 1px tipis semi-putih + highlight tipis di tepi atas
  - radius besar (20–28px), bayangan lembut berlapis
- **Latar:** gradient halus atau 2–3 blob warna ter-blur yang bergerak sangat pelan di belakang kaca.
- **Animasi:** transisi spring halus (Framer Motion) untuk hover kartu, buka modal, perpindahan halaman. Durasi singkat, tidak mengganggu.
- **Mode:** terang dan gelap mengikuti sistem, ada toggle manual.
- **Mobile-first:** grid kartu 2 kolom di HP, 3–5 di layar besar. Tombol Download besar dan mudah ditekan.
- **Aksesibilitas:** kontras teks di atas kaca minimal WCAG AA (tambahkan overlay jika perlu), fokus keyboard terlihat, hormati `prefers-reduced-motion` (matikan blob bergerak dan animasi spring).
- **Performa:** blur itu mahal di HP lama. Pakai hanya pada elemen yang disebut di atas, dan sediakan fallback tanpa blur lewat `@supports not (backdrop-filter: blur(1px))` serta saat `prefers-reduced-transparency`.
- Gambar: `next/image`, lazy load, ukuran responsif.

---

## 8. Environment Variables

```
# Auth.js
AUTH_SECRET=
AUTH_URL=

# OAuth
AUTH_GOOGLE_ID=
AUTH_GOOGLE_SECRET=
AUTH_GITHUB_ID=
AUTH_GITHUB_SECRET=

# Admin whitelist (pisahkan dengan koma)
ADMIN_GOOGLE_EMAILS=
ADMIN_GITHUB_IDS=

# GitHub App (untuk token sementara + tulis metadata)
GITHUB_APP_ID=
GITHUB_APP_PRIVATE_KEY=
GITHUB_APP_INSTALLATION_ID=

# Repo
GITHUB_DATA_REPO=owner/cames-data
GITHUB_STORAGE_REPO=owner/cames-storage

# Batas
MAX_APK_MB=500
```

Sediakan file `.env.example` (tanpa nilai asli). `.env*` masuk `.gitignore`.

---

## 9. Urutan Pembangunan (kerjakan per tahap, minta konfirmasi sebelum lanjut)

1. **Fondasi:** setup Next.js + TS + Tailwind, design tokens, komponen dasar liquid glass (Navbar, Card, Modal, Button), layout, mode terang/gelap.
2. **Halaman publik dengan data dummy:** beranda, kategori, pencarian, detail app. Data mock dari file lokal dulu.
3. **Integrasi GitHub sebagai sumber data:** baca `cames-data` via API, ISR, indeks pencarian.
4. **Auth:** GitHub login developer, lalu login admin dua tahap di `/CAINDEX`, middleware, test akses ditolak.
5. **Upload:** form developer, validasi, draft release, token sementara, upload langsung, finalize. **Uji jalur CORS dulu** (lihat 3.1).
6. **Moderasi:** antrean `/CAINDEX`, approve/reject/suspend, audit log, `revalidateTag`.
7. **Download:** `/dl/[slug]`, tampilan `download_count`, halaman peringatan.
8. **Halaman hukum + lapor**, header keamanan, rate limit.
9. **Polish:** aksesibilitas, performa, fallback blur, SEO publik (sitemap tanpa `/CAINDEX`), deploy Vercel.

---

## 10. Aturan Kerja untuk Claude

- Kerjakan **satu tahap per giliran**. Setelah selesai, ringkas apa yang dibuat, cara menjalankan/mengetes, dan apa yang belum.
- Kalau ada keputusan yang belum tercantum di sini (mis. kategori final, nama warna aksen), **tanya**, jangan menebak.
- Jangan menambah dependensi besar tanpa alasan. Prioritaskan: `next`, `react`, `tailwindcss`, `next-auth`, `zod`, `framer-motion`, `fuse.js`, `@octokit/*`.
- Jangan pernah mencetak secret ke log atau commit.
- Tulis kode TypeScript strict, tanpa `any` kecuali terpaksa dan diberi komentar.
- Teks UI dalam bahasa Indonesia yang santai tapi rapi. Pesan error ramah dan tidak membocorkan detail internal.
- Jika sebuah asumsi di dokumen ini ternyata tidak bisa dipenuhi (batas GitHub, CORS, Vercel), hentikan, jelaskan masalahnya, dan usulkan alternatif sebelum lanjut.

---

## 11. Perintah

```
npm run dev       # development
npm run build     # production build
npm run lint      # lint
npm run typecheck # tsc --noEmit
```
