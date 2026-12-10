"use client";

import Link from "next/link";
import { useTranslation } from "@/components/i18n-provider";
import type { Translations } from "@/lib/i18n";

const APP_VERSION = process.env.NEXT_PUBLIC_APP_VERSION;

// Kept inline (not imported from lib/seo-pages) so the client bundle does not
// pull in the full SEO page copy.
const PRODUCT_LINKS: { href: string; labelKey: keyof Translations }[] = [
  { href: "/features", labelKey: "public_footer_features" },
  { href: "/compare", labelKey: "public_footer_compare" },
  { href: "/about", labelKey: "public_footer_about" },
];
const GUIDE_LINKS: { href: string; labelKey: keyof Translations }[] = [
  { href: "/habit-tracker", labelKey: "public_footer_guide_habit" },
  { href: "/daily-habit-tracker", labelKey: "public_footer_guide_daily" },
  { href: "/routine-tracker", labelKey: "public_footer_guide_routine" },
  { href: "/streak-tracker", labelKey: "public_footer_guide_streak" },
  { href: "/simple-habit-tracker", labelKey: "public_footer_guide_simple" },
];

const linkClass =
  "text-(--pub-muted) transition-colors hover:text-(--pub-ink)";

export function PublicFooter() {
  const { t } = useTranslation();

  return (
    <footer className="border-t border-(--pub-line)">
      <div className="mx-auto grid max-w-[1240px] grid-cols-2 gap-x-6 gap-y-10 px-4 pt-12 pb-8 sm:px-6 md:grid-cols-[1.4fr_repeat(3,minmax(0,1fr))] md:px-12">
        <div className="col-span-2 md:col-span-1">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <img src="/logo.svg" alt="" className="h-7 w-7" />
            <span className="pub-display text-[17px] tracking-[-0.02em]">
              ImproTrack
            </span>
          </Link>
          <p className="mt-3 max-w-[22rem] text-[14px] leading-6 text-(--pub-subtle)">
            {t("public_footer_tagline")}
          </p>
        </div>

        <nav aria-label={t("public_footer_product")} className="grid content-start gap-2.5 text-[14px]">
          <p className="font-semibold text-(--pub-ink)">{t("public_footer_product")}</p>
          {PRODUCT_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className={linkClass}>
              {t(link.labelKey)}
            </Link>
          ))}
          <Link href="/dashboard" className={linkClass}>
            {t("auth_dashboard")}
          </Link>
        </nav>

        <nav aria-label={t("public_footer_guides")} className="grid content-start gap-2.5 text-[14px]">
          <p className="font-semibold text-(--pub-ink)">{t("public_footer_guides")}</p>
          {GUIDE_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className={linkClass}>
              {t(link.labelKey)}
            </Link>
          ))}
        </nav>

        <nav aria-label={t("public_footer_legal")} className="grid content-start gap-2.5 text-[14px]">
          <p className="font-semibold text-(--pub-ink)">{t("public_footer_legal")}</p>
          <Link href="/privacy" className={linkClass}>
            {t("footer_privacy")}
          </Link>
          <Link href="/terms" className={linkClass}>
            {t("footer_terms")}
          </Link>
          <Link href="/sitemap" className={linkClass}>
            {t("footer_sitemap")}
          </Link>
          <a
            href="https://github.com/dedkola/ImproTrack"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            GitHub
          </a>
        </nav>
      </div>

      <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-2 border-t border-(--pub-line) px-4 py-5 text-[13px] text-(--pub-subtle) sm:px-6 md:px-12">
        {/* Prerendered at build time; the client may be in a newer year. */}
        <span suppressHydrationWarning>&copy; {new Date().getFullYear()} ImproTrack</span>
        {APP_VERSION ? <span>v{APP_VERSION}</span> : null}
      </div>
    </footer>
  );
}
