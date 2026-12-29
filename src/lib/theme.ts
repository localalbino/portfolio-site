import { useSyncExternalStore } from "react";

export type Theme = "dark" | "light";

const STORAGE_KEY = "theme";
const LIGHT_MEDIA_QUERY = "(prefers-color-scheme: light)";

const listeners = new Set<() => void>();
let activeMediaQuery: MediaQueryList | null = null;

function readStoredTheme(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "dark" || value === "light" ? value : null;
  } catch {
    return null;
  }
}

function getSystemTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  return window.matchMedia(LIGHT_MEDIA_QUERY).matches ? "light" : "dark";
}

export function getTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  const current = document.documentElement.dataset.theme;
  if (current === "dark" || current === "light") return current;
  return readStoredTheme() ?? getSystemTheme();
}

function notify() {
  for (const listener of listeners) {
    listener();
  }
}

function applyTheme(theme: Theme) {
  if (typeof document !== "undefined") {
    document.documentElement.dataset.theme = theme;
  }
  notify();
}

export function setTheme(theme: Theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Ignore storage errors (e.g. private browsing restrictions).
  }
  applyTheme(theme);
}

export function toggleTheme() {
  setTheme(getTheme() === "dark" ? "light" : "dark");
}

function handleStorage(event: StorageEvent) {
  if (event.key !== STORAGE_KEY) return;
  applyTheme(readStoredTheme() ?? getSystemTheme());
}

function handleMediaChange(event: MediaQueryListEvent) {
  if (readStoredTheme() !== null) return;
  applyTheme(event.matches ? "light" : "dark");
}

function subscribe(listener: () => void): () => void {
  const isFirst = listeners.size === 0;
  listeners.add(listener);

  if (isFirst && typeof window !== "undefined") {
    window.addEventListener("storage", handleStorage);
    activeMediaQuery = window.matchMedia(LIGHT_MEDIA_QUERY);
    activeMediaQuery.addEventListener("change", handleMediaChange);
  }

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorage);
      activeMediaQuery?.removeEventListener("change", handleMediaChange);
      activeMediaQuery = null;
    }
  };
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getTheme, () => "dark");
  return { theme, setTheme, toggleTheme } as const;
}
