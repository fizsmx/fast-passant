export type ThemeMode = "light" | "dark";

const THEME_STORAGE_KEY = "fast_passant_theme_preference";

export class ThemePreferenceService {
  static getInitialTheme(): ThemeMode {
    if (typeof window !== "undefined" && window.localStorage) {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "dark" || saved === "light") {
        return saved;
      }
    }

    // Criterio 3: Detectar preferencia del Sistema Operativo al abrir por primera vez
    if (
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    ) {
      return "dark";
    }

    return "light";
  }

  static applyTheme(mode: ThemeMode, persist = true): ThemeMode {
    if (typeof document !== "undefined" && document.documentElement) {
      if (mode === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      document.documentElement.setAttribute("data-theme", mode);
    }

    // Criterio 2: Recordar y mantener preferencia visual en localStorage entre sesiones
    if (persist && typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(THEME_STORAGE_KEY, mode);
    }

    return mode;
  }

  static toggleTheme(current: ThemeMode): ThemeMode {
    const next: ThemeMode = current === "dark" ? "light" : "dark";
    return ThemePreferenceService.applyTheme(next, true);
  }
}
