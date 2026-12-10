"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useTranslation } from "@/components/i18n-provider";
import type { Locale } from "@/lib/i18n";
import {
  LANDING_COPY_EN,
  loadLandingCopy,
  type LandingCopy,
} from "@/lib/landing-copy";

const loaded = new Map<Locale, LandingCopy>([["en", LANDING_COPY_EN]]);

/** The copy on screen and the locale it belongs to. */
type LandingCopyState = { locale: Locale; copy: LandingCopy };

const EN_STATE: LandingCopyState = { locale: "en", copy: LANDING_COPY_EN };

const LandingCopyContext = createContext<LandingCopyState>(EN_STATE);

/**
 * Follows the app locale, or `locale` when given (the English-only SEO pages
 * pin it). The previous locale's copy stays on screen until the next one has
 * loaded, so the page never flashes untranslated keys.
 */
export function LandingCopyProvider({
  children,
  locale: pinnedLocale,
}: {
  children: React.ReactNode;
  locale?: Locale;
}) {
  const { locale: appLocale } = useTranslation();
  const locale = pinnedLocale ?? appLocale;
  const [state, setState] = useState<LandingCopyState>(() => {
    const cached = loaded.get(locale);
    return cached ? { locale, copy: cached } : EN_STATE;
  });

  useEffect(() => {
    const cached = loaded.get(locale);
    if (cached) {
      setState((current) => (current.copy === cached ? current : { locale, copy: cached }));
      return;
    }

    let isCurrent = true;
    loadLandingCopy(locale)
      .then((next) => {
        loaded.set(locale, next);
        if (isCurrent) setState({ locale, copy: next });
      })
      .catch((error: unknown) => {
        console.error(`[landing] Failed to load copy for "${locale}".`, error);
      });

    return () => {
      isCurrent = false;
    };
  }, [locale]);

  return <LandingCopyContext.Provider value={state}>{children}</LandingCopyContext.Provider>;
}

export function useLandingCopy() {
  return useContext(LandingCopyContext).copy;
}

/** The locale of the copy on screen, so dates match the text around them. */
export function useLandingLocale() {
  return useContext(LandingCopyContext).locale;
}
