import type { Locale } from "@/lib/i18n";
import { en } from "@/lib/landing-copy/en";

/**
 * Copy for the landing page and its mockups. Kept apart from the app's
 * translation catalogs so the dashboard bundle never carries it; English is
 * bundled with the landing, the other locales load on demand.
 */
export type LandingCopy = typeof en;

export const LANDING_COPY_EN: LandingCopy = en;

type LandingCopyModule = { copy: LandingCopy };

// A full Record, so adding a locale to the app without landing copy fails typecheck.
const LANDING_COPY_LOADERS: Record<Exclude<Locale, "en">, () => Promise<LandingCopyModule>> = {
  es: () => import("@/lib/landing-copy/es"),
  pt: () => import("@/lib/landing-copy/pt"),
  fr: () => import("@/lib/landing-copy/fr"),
  de: () => import("@/lib/landing-copy/de"),
  it: () => import("@/lib/landing-copy/it"),
  nl: () => import("@/lib/landing-copy/nl"),
  pl: () => import("@/lib/landing-copy/pl"),
  uk: () => import("@/lib/landing-copy/uk"),
  ru: () => import("@/lib/landing-copy/ru"),
  tr: () => import("@/lib/landing-copy/tr"),
  ar: () => import("@/lib/landing-copy/ar"),
  hi: () => import("@/lib/landing-copy/hi"),
  "zh-CN": () => import("@/lib/landing-copy/zh-CN"),
  "zh-TW": () => import("@/lib/landing-copy/zh-TW"),
  ja: () => import("@/lib/landing-copy/ja"),
  ko: () => import("@/lib/landing-copy/ko"),
};

export async function loadLandingCopy(locale: Locale): Promise<LandingCopy> {
  if (locale === "en") return LANDING_COPY_EN;
  const landingModule = await LANDING_COPY_LOADERS[locale]();
  return landingModule.copy;
}

/** Replaces {key} placeholders. */
export function fmt(template: string, params: Record<string, string | number>) {
  let text = template;
  for (const [key, value] of Object.entries(params)) {
    text = text.replaceAll(`{${key}}`, String(value));
  }
  return text;
}
