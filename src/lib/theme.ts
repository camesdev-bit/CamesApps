export type ThemeChoice = "system" | "light" | "dark";

export const THEME_STORAGE_KEY = "cames-theme";

/**
 * Runs inline in <head> before paint. Only sets `data-theme` when the user
 * explicitly picked light/dark; otherwise CSS follows the system preference.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

export function readThemeChoice(): ThemeChoice {
  try {
    const value = window.localStorage.getItem(THEME_STORAGE_KEY);
    return value === "light" || value === "dark" ? value : "system";
  } catch {
    return "system";
  }
}

export function applyThemeChoice(choice: ThemeChoice): void {
  const root = document.documentElement;
  try {
    if (choice === "system") {
      root.removeAttribute("data-theme");
      window.localStorage.removeItem(THEME_STORAGE_KEY);
    } else {
      root.setAttribute("data-theme", choice);
      window.localStorage.setItem(THEME_STORAGE_KEY, choice);
    }
  } catch {
    // localStorage can be unavailable (private mode); the attribute still applies.
  }
  window.dispatchEvent(new Event("cames-theme-change"));
}

export function nextThemeChoice(current: ThemeChoice): ThemeChoice {
  if (current === "system") return "light";
  if (current === "light") return "dark";
  return "system";
}
