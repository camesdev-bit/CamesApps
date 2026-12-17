"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useId, useRef, useState } from "react";
import type { Category } from "@/types/app";

interface CategoryPillProps {
  categories: Category[];
  value: string | null;
  onChange: (slug: string | null) => void;
}

/** Liquid-glass pill under the header that opens a glass dropdown of categories. */
export function CategoryPill({ categories, value, onChange }: CategoryPillProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const current = categories.find((c) => c.slug === value);

  useEffect(() => {
    if (!open) return;
    function onPointer(e: PointerEvent) {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function pick(slug: string | null) {
    onChange(slug);
    setOpen(false);
  }

  return (
    <div ref={rootRef} className="relative inline-block">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((v) => !v)}
        className="glass flex h-10 min-w-[150px] items-center justify-between gap-3 rounded-full px-5 text-[15px] uppercase tracking-wide transition hover:brightness-110 sm:h-11 sm:min-w-[180px]"
      >
        <span>{current ? current.label : "Semua Kategori"}</span>
        <motion.svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          aria-hidden="true"
          animate={{ rotate: open ? 180 : 0 }}
        >
          <path d="m6 9 6 6 6-6" />
        </motion.svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            id={listId}
            role="listbox"
            aria-label="Pilih kategori"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            className="glass absolute left-0 top-full z-30 mt-2 w-56 origin-top-left overflow-hidden rounded-[var(--radius-md)] p-1.5"
          >
            {[{ slug: null, label: "Semua Kategori" } as const, ...categories].map((c) => {
              const selected = c.slug === value;
              return (
                <li key={c.slug ?? "all"} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    onClick={() => pick(c.slug)}
                    className={`flex w-full items-center justify-between rounded-[14px] px-3.5 py-2.5 text-left text-[15px] uppercase tracking-wide transition hover:bg-white/15 ${selected ? "bg-white/20" : ""}`}
                  >
                    {c.label}
                    {selected && <span aria-hidden="true">●</span>}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
