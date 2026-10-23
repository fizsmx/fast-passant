import { describe, it, expect, beforeEach, vi } from "vitest";
import { ThemePreferenceService } from "../ThemePreferenceService";

describe("SCRUM-13: Cambio a Modo Oscuro de la Interfaz", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.classList.remove("dark");
  });

  it("Escenario 1: Alterna inmediatamente la paleta a modo oscuro en el DOM al presionar el interruptor", () => {
    const next = ThemePreferenceService.toggleTheme("light");
    expect(next).toBe("dark");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });

  it("Escenario 2: Recuerda y mantiene la preferencia de modo oscuro al cerrar y volver a abrir sesión", () => {
    ThemePreferenceService.applyTheme("dark", true);
    const restored = ThemePreferenceService.getInitialTheme();
    expect(restored).toBe("dark");
  });

  it("Escenario 3: Detecta automáticamente el modo oscuro del sistema operativo al abrir por primera vez", () => {
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: query === "(prefers-color-scheme: dark)",
        media: query,
      })),
    });

    const detected = ThemePreferenceService.getInitialTheme();
    expect(detected).toBe("dark");
  });
});
