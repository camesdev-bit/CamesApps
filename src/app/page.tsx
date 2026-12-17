import { HeroCard } from "@/components/home/HeroCard";
import { HomeBrowser } from "@/components/home/HomeBrowser";
import { CATEGORIES, getLatestApps } from "@/lib/mock-apps";

export default function HomePage() {
  return <HomeBrowser header={<HeroCard />} apps={getLatestApps()} categories={CATEGORIES} />;
}
