"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Download, Menu, X } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { AuthControls } from "@/components/auth-controls";
import { useFirebaseAuth } from "@/components/firebase-auth-provider";
import { LanguageSwitcher } from "@/components/language-switcher";
import { PublicFooter } from "@/components/public-footer";
import { usePwaInstall } from "@/components/pwa-controller";
import { useTranslation } from "@/components/i18n-provider";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  PUBLIC_SECTION_LINKS,
  type PublicNavLink as PublicPageNavLink,
} from "@/lib/public-nav";


function PublicNavLink({
  href,
  label,
  isActive,
  className,
  onNavigate,
}: PublicPageNavLink & {
  isActive: boolean;
  className: string;
  onNavigate?: () => void;
}) {
  if (href.startsWith("#")) {
    return (
      <a href={href} className={className} onClick={onNavigate}>
        {label}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={className}
      aria-current={isActive ? "page" : undefined}
      onClick={onNavigate}
    >
      {label}
    </Link>
  );
}

export function PublicPageShell({ children }: { children: React.ReactNode }) {
  const { t } = useTranslation();
  const { user } = useFirebaseAuth();
  const pathname = usePathname();
  // The home-page sections: anchors on /, /#… everywhere else.
  const navLinks = PUBLIC_SECTION_LINKS.map((link) => ({
    href: pathname === "/" ? `#${link.id}` : `/#${link.id}`,
    label: t(link.labelKey),
  }));
  const mobileMenuId = useId();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { hasMounted, installMode, isInstallAvailable, requestInstall } =
    usePwaInstall();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const installLabel =
    installMode === "ios" ? t("install_app_short") : t("install_app");
  const mobileInstallLabel =
    installMode === "ios" ? t("install_how") : t("install_app");
  const showInstall = hasMounted && isInstallAvailable;
  const ctaLabel = user ? t("auth_open_dashboard") : t("public_start_tracking");

  return (
    <div className="pub-page relative min-h-screen">
      <a
        href="#main-content"
        className="sr-only z-[120] rounded-xl bg-ink-950 px-4 py-2 text-[14px] font-semibold text-white shadow-lg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {t("skip_to_content")}
      </a>

      <header className="pub-header sticky top-0 z-40">
        <div className="mx-auto flex max-w-[1240px] items-center gap-3 px-4 py-3 sm:px-6 md:gap-6 md:px-12 md:py-4">
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <img src="/logo.svg" alt="" className="h-8 w-8" />
            <span className="pub-display text-[19px] tracking-[-0.02em] max-sm:sr-only">
              ImproTrack
            </span>
          </Link>

          {navLinks.length > 0 ? (
            <nav
              aria-label={t("public_nav_aria")}
              className="pub-nav-track hidden items-center gap-1 rounded-full p-1 text-[14px] font-medium xl:flex"
            >
              {navLinks.map((link) => (
                <PublicNavLink
                  key={`${link.href}-${link.label}`}
                  {...link}
                  isActive={pathname === link.href}
                  className="pub-nav-link"
                />
              ))}
            </nav>
          ) : null}

          <div className="ms-auto flex items-center gap-1 sm:gap-2">
            {/* Below sm these two live in the menu panel to keep the bar on one line. */}
            <div className="hidden items-center gap-1 sm:flex sm:gap-2">
              <ThemeToggle showLabel={false} />
              <LanguageSwitcher />
            </div>

            {showInstall ? (
              <button
                type="button"
                onClick={() => void requestInstall()}
                className="pub-btn pub-btn-ghost pub-btn-sm hidden text-(--pub-accent-text) md:inline-flex"
              >
                <Download className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                {installLabel}
              </button>
            ) : null}

            <div className="hidden lg:block">
              <AuthControls variant="landing" />
            </div>

            <Link href="/dashboard" className="pub-btn pub-btn-accent pub-btn-sm whitespace-nowrap">
              {ctaLabel}
              <ArrowRight
                className="hidden h-4 w-4 sm:block rtl:rotate-180"
                strokeWidth={2}
                aria-hidden="true"
              />
            </Link>

            <button
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-controls={mobileMenuId}
              aria-label={mobileMenuOpen ? t("close_menu") : t("open_menu")}
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-full border border-(--pub-border) text-(--pub-ink) xl:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div
          id={mobileMenuId}
          className={`${mobileMenuOpen ? "block" : "hidden"} border-t border-(--pub-line) xl:hidden`}
        >
          <div className="mx-auto max-w-[1240px] px-4 py-3 sm:px-6 md:px-12">
            {navLinks.length > 0 ? (
              <nav
                aria-label={t("public_nav_mobile_aria")}
                className="grid gap-1 text-[16px] font-medium"
              >
                {navLinks.map((link) => (
                  <PublicNavLink
                    key={`${link.href}-${link.label}-mobile`}
                    {...link}
                    isActive={pathname === link.href}
                    className="pub-nav-link flex min-h-11 items-center"
                    onNavigate={() => setMobileMenuOpen(false)}
                  />
                ))}
              </nav>
            ) : null}

            {showInstall ? (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  void requestInstall();
                }}
                className="pub-btn pub-btn-ghost pub-btn-sm mt-2 w-full justify-start text-(--pub-accent-text)"
              >
                <Download className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                {mobileInstallLabel}
              </button>
            ) : null}

            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-(--pub-line) pt-3">
              <div className="flex items-center gap-2 sm:hidden">
                <ThemeToggle showLabel={false} />
                <LanguageSwitcher />
              </div>
              <div className="lg:hidden">
                <AuthControls variant="landing" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <main id="main-content" className="relative">
        {children}
      </main>

      <PublicFooter />
    </div>
  );
}
