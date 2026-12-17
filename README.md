# cames-web — CamesApps

Marketplace APK Android (lihat `CLAUDE.md` untuk spesifikasi lengkap).

## Jalankan

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run lint
npm run typecheck
```

## Status: Tahap 1 (Fondasi) ✅

- Next.js 16 (App Router) + TypeScript strict + Tailwind v4
- Font **Anton** untuk semua teks (`next/font/google`, self-hosted)
- Design tokens di `src/app/globals.css` (CSS variables, terang/gelap)
- Liquid glass: `.glass` + fallback `@supports not (backdrop-filter)` & `prefers-reduced-transparency`
- Komponen: `Glass`, `Button`/`ButtonLink`, `Modal`, `AppCard`, `CategoryPill` (dropdown), `SearchFab`, `ThemeToggle`, `BrandLogo`
- Mode terang/gelap ikut sistem + toggle manual (tanpa flash)
- Framer Motion (spring) + hormati `prefers-reduced-motion`
- Beranda sesuai mockup dengan data dummy (`src/lib/mock-apps.ts`)

## Perubahan akhir

- Logo situs memakai logo milik pemilik (`public/logo.webp`) di bagian atas.
- Data contoh aplikasi dihapus dari beranda (halaman menampilkan "Belum ada").
  File `src/lib/mock-apps.ts` tetap ada sebagai sumber data untuk Tahap 3.
