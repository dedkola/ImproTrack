"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  EN_TRANSLATIONS,
  getLanguageMeta,
  LANGUAGES,
  loadTranslations,
  type Locale,
  type Translations,
} from "@/lib/i18n";

const STORAGE_KEY = "improtrack_language";
const DEFAULT_LOCALE: Locale = "en";

type I18nContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: keyof Translations, params?: Record<string, string>) => string;
};

const I18nContext = createContext<I18nContextValue>({
  locale: DEFAULT_LOCALE,
  setLocale: () => undefined,
  t: (key) => key as string,
});

function resolveLocale(): Locale {
  if (typeof window === "undefined") return DEFAULT_LOCALE;

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && LANGUAGES.some((l) => l.code === stored)) {
      return stored as Locale;
    }
  } catch {
    // localStorage unavailable — fall through
  }

  // Try to match browser language
  const browserLang = navigator.language ?? "";
  const exact = LANGUAGES.find((l) => l.code === browserLang);
  if (exact) return exact.code;

  // Try prefix match (e.g. "en-US" → "en")
  const prefix = browserLang.split("-")[0];
  const prefixMatch = LANGUAGES.find((l) => l.code === prefix);
  if (prefixMatch) return prefixMatch.code;

  return DEFAULT_LOCALE;
}

type LocaleState = { locale: Locale; translations: Translations };

export function I18nProvider({ children }: { children: React.ReactNode }) {
  // Locale and its translations change together, once the locale's chunk
  // has loaded, so the UI never shows one locale's text with another's lang.
  const [state, setState] = useState<LocaleState>({
    locale: DEFAULT_LOCALE,
    translations: EN_TRANSLATIONS,
  });
  const requestedLocaleRef = useRef<Locale>(DEFAULT_LOCALE);
  const { locale, translations } = state;

  const applyLocale = useCallback((next: Locale) => {
    requestedLocaleRef.current = next;
    loadTranslations(next)
      .then((nextTranslations) => {
        // Ignore a slow load that a newer selection has superseded.
        if (requestedLocaleRef.current !== next) return;
        setState({ locale: next, translations: nextTranslations });
      })
      .catch((error: unknown) => {
        console.error(`[i18n] Failed to load translations for "${next}".`, error);
      });
  }, []);

  // Hydrate from localStorage / browser language on client
  useEffect(() => {
    applyLocale(resolveLocale());
  }, [applyLocale]);

  // Apply RTL direction and lang attribute on locale change
  useEffect(() => {
    const meta = getLanguageMeta(locale);
    document.documentElement.lang = locale;
    document.documentElement.dir = meta.rtl ? "rtl" : "ltr";
  }, [locale]);

  const setLocale = useCallback(
    (next: Locale) => {
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // localStorage unavailable
      }
      applyLocale(next);
    },
    [applyLocale],
  );

  const t = useCallback(
    (key: keyof Translations, params?: Record<string, string>): string => {
      let text: string = translations[key] ?? (key as string);
      if (params) {
        for (const [k, v] of Object.entries(params)) {
          text = text.replaceAll(`{${k}}`, v);
        }
      }
      return text;
    },
    [translations],
  );

  const value = useMemo(
    () => ({ locale, setLocale, t }),
    [locale, setLocale, t],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useTranslation(): I18nContextValue {
  return useContext(I18nContext);
}
