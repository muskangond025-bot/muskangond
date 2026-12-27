"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { Language } from "@/data/translations";

export type ThemeMode = "light" | "dark";

type PreferencesContextValue = {
  lang: Language;
  setLang: (lang: Language) => void;
  theme: ThemeMode;
  toggleTheme: () => void;
};

const PreferencesContext = createContext<PreferencesContextValue>({
  lang: "en",
  setLang: () => {},
  theme: "light",
  toggleTheme: () => {},
});

const listeners = new Set<() => void>();
const notify = () => listeners.forEach((fn) => fn());

const subscribe = (callback: () => void) => {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === "mws-theme" || e.key === "mws-lang") callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
};

const readTheme = (): ThemeMode => {
  try {
    return localStorage.getItem("mws-theme") === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
};

const readLang = (): Language => {
  try {
    const val = localStorage.getItem("mws-lang");
    return val === "hi" || val === "mr" ? val : "en";
  } catch {
    return "en";
  }
};

export default function PreferencesProvider({
  children,
}: {
  children: ReactNode;
}) {
  const theme = useSyncExternalStore(subscribe, readTheme, () => "light" as ThemeMode);
  const lang = useSyncExternalStore(subscribe, readLang, () => "en" as Language);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((nextLang: Language) => {
    try {
      localStorage.setItem("mws-lang", nextLang);
    } catch {}
    document.documentElement.lang = nextLang;
    notify();
  }, []);

  const toggleTheme = useCallback(() => {
    const next: ThemeMode = readTheme() === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("mws-theme", next);
    } catch {}
    document.documentElement.classList.toggle("dark", next === "dark");
    notify();
  }, []);

  return (
    <PreferencesContext.Provider value={{ lang, setLang, theme, toggleTheme }}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  return useContext(PreferencesContext);
}
