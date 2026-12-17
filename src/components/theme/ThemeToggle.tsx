"use client";

import { useSyncExternalStore } from "react";
import { applyThemeChoice, nextThemeChoice, readThemeChoice, type ThemeChoice } from "@/lib/theme";

function subscribe(callback: () => void) {
  window.addEventListener("cames-theme-change", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("cames-theme-change", callback);
    window.removeEventListener("storage", callback);
  };
}

const LABELS: Record<ThemeChoice, string> = {
  system: "Tema: ikuti sistem",
  light: "Tema: terang",
  dark: "Tema: gelap",
};

function Icon({ choice }: { choice: ThemeChoice }) {
  const common = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  if (choice === "light") {
    return (
      <svg {...common} aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    );
  }
  if (choice === "dark") {
    return (
      <svg {...common} aria-hidden="true">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
    );
  }
  return (
    <svg {...common} aria-hidden="true">
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4" />
    </svg>
  );
}

/** Cycles system → light → dark. */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const choice = useSyncExternalStore<ThemeChoice>(subscribe, readThemeChoice, () => "system");
  const label = LABELS[choice];

  return (
    <button
      type="button"
      onClick={() => applyThemeChoice(nextThemeChoice(choice))}
      aria-label={`${label}. Ketuk untuk ganti.`}
      title={label}
      className={`grid size-9 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20 ${className}`}
    >
      <Icon choice={choice} />
    </button>
  );
}
