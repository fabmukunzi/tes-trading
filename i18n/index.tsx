"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { en } from "./en";
import { zh } from "./zh";

/**
 * Minimal client-side i18n. No library.
 *  - UI copy lives in two dictionaries with the same shape: i18n/en.ts and i18n/zh.ts
 *  - Sample data in /data carries its own { en, zh } pairs, read with `loc()`
 */
export type Lang = "en" | "zh";
export type L = { readonly en: string; readonly zh: string };
export type Dict = typeof en;

const dictionaries: Record<Lang, Dict> = { en, zh };
const STORAGE_KEY = "site-lang";

type I18n = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Dict;
  /** Pick the current language from a { en, zh } pair (plain strings pass through). */
  loc: (value: L | string) => string;
};

const I18nContext = createContext<I18n | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  // Always render English first so server and client markup match, then switch.
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      // Storage can be blocked (private mode, in-app browsers); fall back to the URL or browser language.
    }
    const initial = fromUrl ?? stored ?? (navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en");
    if (initial === "zh") setLangState("zh");
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be unavailable in some in-app browsers; the toggle still works.
    }
  }, []);

  const value = useMemo<I18n>(
    () => ({
      lang,
      setLang,
      t: dictionaries[lang],
      loc: (v) => (typeof v === "string" ? v : v[lang]),
    }),
    [lang, setLang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  return ctx;
}

/** Replace {tokens} in a dictionary string. */
export function fmt(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? ""));
}
