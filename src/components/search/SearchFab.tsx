"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useCallback, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { Modal } from "@/components/ui/Modal";
import type { AppListing } from "@/types/app";

function SearchIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5 5" />
    </svg>
  );
}

function normalize(s: string) {
  return s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
}

/**
 * Floating liquid-glass search button (bottom centre) that opens a search modal.
 * Simple substring match for now; swapped for Fuse.js + server index in stage 2–3.
 */
export function SearchFab({ apps }: { apps: AppListing[] }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const close = useCallback(() => setOpen(false), []);

  const results = useMemo(() => {
    const q = normalize(query.trim());
    if (!q) return apps.slice(0, 6);
    return apps.filter((a) =>
      normalize(`${a.name} ${a.shortDescription} ${a.category} ${a.developer.githubUsername}`).includes(q),
    );
  }, [apps, query]);

  // Portal to <body> so `position: fixed` isn't trapped by the page-transition transform.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const fab = (
    <motion.button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Cari aplikasi"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.92 }}
        className="glass glass-neutral fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-1/2 z-40 -ml-7 grid size-14 place-items-center rounded-full text-accent-soft"
      >
        <SearchIcon size={26} />
      </motion.button>
  );

  return (
    <>
      {mounted && createPortal(fab, document.body)}

      <Modal open={open} onClose={close} title="Cari Aplikasi" initialFocusRef={inputRef}>
        <label className="relative block">
          <span className="sr-only">Kata kunci</span>
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/60">
            <SearchIcon size={18} />
          </span>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Nama aplikasi, kategori, developer…"
            maxLength={80}
            className="h-12 w-full rounded-full border border-white/20 bg-white/10 pl-11 pr-4 text-[16px] text-white placeholder:text-white/50 focus:border-white/50 focus:outline-none"
          />
        </label>

        <p className="mt-4 text-[12px] uppercase tracking-widest text-white/55" aria-live="polite">
          {query.trim() ? `${results.length} hasil` : "Terbaru"}
        </p>

        <ul className="mt-2 max-h-[45vh] space-y-1 overflow-y-auto pr-1">
          {results.map((app) => (
            <li key={app.slug} className="flex items-center gap-3 rounded-[16px] p-2 transition hover:bg-white/10">
              <div className="relative size-11 shrink-0 overflow-hidden rounded-[12px] bg-icon-placeholder">
                <Image src={app.iconUrl} alt="" fill sizes="44px" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-[17px] uppercase leading-tight">{app.name}</p>
                <p className="truncate text-[13px] text-white/65">{app.shortDescription}</p>
              </div>
            </li>
          ))}
          {results.length === 0 && (
            <li className="py-8 text-center text-white/70">Belum ada aplikasi yang cocok. Coba kata lain, ya.</li>
          )}
        </ul>
      </Modal>
    </>
  );
}
