import { HeroCard } from "@/components/home/HeroCard";
import { HomeBrowser } from "@/components/home/HomeBrowser";
import { CATEGORIES } from "@/lib/mock-apps";

// Contoh (mock) sengaja dihapus sesuai permintaan pemilik.
// Beranda diisi data asli dari repo `cames-data` di Tahap 3 (getApps()).
const apps: [] = [];

export default function HomePage() {
  return <HomeBrowser header={<HeroCard />} apps={apps} categories={CATEGORIES} />;
}
