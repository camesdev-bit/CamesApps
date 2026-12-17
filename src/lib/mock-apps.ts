import type { AppListing, AppMeta, Category } from "@/types/app";

/**
 * Temporary local mock data (stage 1–2). Replaced by the `cames-data`
 * GitHub repo in stage 3. Categories are placeholders until confirmed.
 */
export const CATEGORIES: Category[] = [
  { slug: "game", label: "Game" },
  { slug: "produktivitas", label: "Produktivitas" },
  { slug: "alat", label: "Alat" },
  { slug: "hiburan", label: "Hiburan" },
  { slug: "pendidikan", label: "Pendidikan" },
  { slug: "gaya-hidup", label: "Gaya Hidup" },
];

type Seed = Pick<AppMeta, "slug" | "name" | "shortDescription" | "category" | "version"> & {
  dev: string;
  devId: number;
  sizeMb: number;
  daysAgo: number;
  featured?: boolean;
};

const SEEDS: Seed[] = [
  { slug: "kasir-kilat", name: "Kasir Kilat", shortDescription: "Aplikasi kasir ringan buat warung dan UMKM, jalan offline.", category: "produktivitas", version: "2.1.0", dev: "rizkydev", devId: 1001, sizeMb: 18, daysAgo: 1, featured: true },
  { slug: "pixel-runner", name: "Pixel Runner", shortDescription: "Game lari retro 8-bit. Lompat, hindari rintangan, kejar skor tertinggi.", category: "game", version: "1.4.2", dev: "nadia-games", devId: 1002, sizeMb: 64, daysAgo: 2, featured: true },
  { slug: "catatan-santai", name: "Catatan Santai", shortDescription: "Catat ide kapan saja. Simpel, cepat, dan tanpa iklan.", category: "produktivitas", version: "3.0.0", dev: "budi-s", devId: 1003, sizeMb: 9, daysAgo: 3 },
  { slug: "ojol-tracker", name: "Ojol Tracker", shortDescription: "Pantau pendapatan harian driver ojol dengan grafik yang gampang dibaca.", category: "alat", version: "1.0.5", dev: "rizkydev", devId: 1001, sizeMb: 22, daysAgo: 4 },
  { slug: "resep-nusantara", name: "Resep Nusantara", shortDescription: "Ribuan resep masakan Indonesia dari Sabang sampai Merauke.", category: "gaya-hidup", version: "5.2.1", dev: "dapur-kita", devId: 1004, sizeMb: 35, daysAgo: 6, featured: true },
  { slug: "musik-offline", name: "Musik Offline", shortDescription: "Pemutar musik lokal dengan equalizer dan mode hemat baterai.", category: "hiburan", version: "2.8.0", dev: "sora-audio", devId: 1005, sizeMb: 27, daysAgo: 8 },
  { slug: "kalkulator-zakat", name: "Kalkulator Zakat", shortDescription: "Hitung zakat mal, profesi, dan fitrah dengan mudah dan akurat.", category: "alat", version: "1.2.0", dev: "amal-labs", devId: 1006, sizeMb: 7, daysAgo: 10 },
  { slug: "quran-mini", name: "Quran Mini", shortDescription: "Baca Al-Qur'an dengan terjemahan, ringan untuk HP lama.", category: "pendidikan", version: "4.0.3", dev: "amal-labs", devId: 1006, sizeMb: 41, daysAgo: 12 },
];

const NOW = Date.UTC(2026, 11, 17);

export const MOCK_APPS: AppListing[] = SEEDS.map((s, i) => {
  const iso = new Date(NOW - s.daysAgo * 86_400_000).toISOString();
  return {
    slug: s.slug,
    name: s.name,
    shortDescription: s.shortDescription,
    description: s.shortDescription,
    category: s.category,
    developer: { githubId: s.devId, githubUsername: s.dev },
    version: s.version,
    versionCode: i + 1,
    minAndroid: "8.0",
    packageName: `com.${s.dev.replace(/[^a-z]/g, "")}.${s.slug.replace(/-/g, "")}`,
    sizeBytes: s.sizeMb * 1024 * 1024,
    sha256: "0".repeat(64),
    release: { tag: `${s.slug}-v${s.version}`, assetId: 100000 + i, assetName: `${s.slug}-${s.version}.apk` },
    status: "approved",
    createdAt: iso,
    updatedAt: iso,
    iconUrl: `/mock/${s.slug}-icon.svg`,
    bannerUrl: `/mock/${s.slug}-banner.svg`,
    screenshotUrls: [],
    featured: s.featured,
  };
});

export function getApprovedApps(): AppListing[] {
  return MOCK_APPS.filter((a) => a.status === "approved");
}

export function getLatestApps(limit = 20): AppListing[] {
  return [...getApprovedApps()]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, limit);
}

export function getFeaturedApps(): AppListing[] {
  return getApprovedApps().filter((a) => a.featured);
}
