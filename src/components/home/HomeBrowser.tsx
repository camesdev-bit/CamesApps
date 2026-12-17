"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState, type ReactNode } from "react";
import { AppCard } from "@/components/app/AppCard";
import { CategoryPill } from "@/components/home/CategoryPill";
import { SearchFab } from "@/components/search/SearchFab";
import type { AppListing, Category } from "@/types/app";

interface HomeBrowserProps {
  header: ReactNode;
  apps: AppListing[];
  categories: Category[];
}

/** Home layout from the mockup: blue grid hero (glass header + pill), then the app list. */
export function HomeBrowser({ header, apps, categories }: HomeBrowserProps) {
  const [category, setCategory] = useState<string | null>(null);

  const visible = useMemo(
    () => (category ? apps.filter((a) => a.category === category) : apps),
    [apps, category],
  );

  const emptyMessage =
    apps.length === 0
      ? "Marketplace belum punya aplikasi. Data asli akan muncul dari repo `cames-data` begitu tersedia."
      : "Belum ada aplikasi di kategori ini.";

  return (
    <>
      {/* Hero */}
      <section className="hero-grid relative isolate rounded-b-[36px] pb-14 pt-8 sm:rounded-b-[48px] sm:pb-20 sm:pt-12">
        {/* Slow blurred blobs behind the glass (clipped to the hero). */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden rounded-b-[inherit]">
          <div className="blob blob-a left-[-10%] top-[-20%] size-64 sm:size-96" />
          <div className="blob blob-b right-[-15%] top-[10%] size-56 sm:size-80" />
          <div className="blob blob-c bottom-[-30%] left-[30%] size-48 sm:size-72" />
        </div>

        <div className="mx-auto w-full max-w-6xl px-[9%] sm:px-8">
          <div className="max-w-xl">{header}</div>
          {apps.length > 0 && (
            <div className="mt-3 sm:mt-4">
              <CategoryPill categories={categories} value={category} onChange={setCategory} />
            </div>
          )}
        </div>
      </section>

      {/* App list */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-[9%] pb-32 pt-3 sm:px-8 sm:pt-6">
        <h2 className="sr-only">Daftar aplikasi</h2>
        {apps.length === 0 ? (
          <div className="glass glass-neutral mx-auto mt-10 max-w-md rounded-[var(--radius-xl)] p-8 text-center">
            <p className="text-3xl uppercase leading-none">Belum ada</p>
            <p className="mt-3 text-[15px] leading-relaxed text-white/80">{emptyMessage}</p>
          </div>
        ) : (
          <>
            <motion.ul layout className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 xl:grid-cols-3">
              <AnimatePresence mode="popLayout" initial={false}>
                {visible.map((app, i) => (
                  <motion.li
                    key={app.slug}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                  >
                    <AppCard app={app} priority={i < 2} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>

            {visible.length === 0 && (
              <p className="py-16 text-center text-lg text-white/70">{emptyMessage}</p>
            )}
          </>
        )}
      </main>

      <SearchFab apps={apps} />
    </>
  );
}
