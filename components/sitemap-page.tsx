"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PublicPageShell } from "@/components/public-page-shell";
import { useTranslation } from "@/components/i18n-provider";
import type { Translations } from "@/lib/i18n";

const routeTranslationKeys: Record<
  string,
  { title: keyof Translations; description: keyof Translations }
> = {
  "/": {
    title: "sitemap_route_home_title",
    description: "sitemap_route_home_desc",
  },
  "/privacy": {
    title: "sitemap_route_privacy_title",
    description: "sitemap_route_privacy_desc",
  },
  "/terms": {
    title: "sitemap_route_terms_title",
    description: "sitemap_route_terms_desc",
  },
  "/sitemap": {
    title: "sitemap_route_sitemap_title",
    description: "sitemap_route_sitemap_desc",
  },
};

export type SitemapRouteLink = {
  href: string;
  title: string;
  description: string;
};

/**
 * Route data comes from the server page as props, so the full SEO content
 * module behind it stays out of this client component's bundle.
 */
export function SitemapPage({
  routes,
  crawlerBlockedPaths,
}: {
  routes: SitemapRouteLink[];
  crawlerBlockedPaths: string[];
}) {
  const { t } = useTranslation();
  const seoFiles = [
    {
      href: "/sitemap.xml",
      label: "sitemap.xml",
      description: t("sitemap_file_xml_desc"),
    },
    {
      href: "/robots.txt",
      label: "robots.txt",
      description: t("sitemap_file_robots_desc"),
    },
  ];

  return (
    <PublicPageShell>
      <section className="lp-hero" aria-labelledby="lp-sitemap-title">
        <div className="lp-w">
          <div className="lp-num">{t("sitemap_title_label")}</div>
          <h1 id="lp-sitemap-title" className="pub-display lp-h1 lp-h1-seo">
            {t("sitemap_heading")}
          </h1>
          <p className="lp-lead lp-legal-intro">{t("sitemap_intro")}</p>
        </div>
      </section>

      <section className="lp-sec lp-sec-tight">
        <div className="lp-w">
          <div className="lp-more">
            {routes.map((route) => {
              const display = routeTranslationKeys[route.href];

              return (
                <Link key={route.href} href={route.href} className="lp-oc">
                  <span className="lp-path">{route.href}</span>
                  <h2 className="lp-h3">{display ? t(display.title) : route.title}</h2>
                  <p>{display ? t(display.description) : route.description}</p>
                  <span className="lp-oc-go">
                    {t("sitemap_open_page")}
                    <ArrowRight size={16} className="rtl:rotate-180" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="lp-two lp-sitemap-meta">
            <div className="lp-panel">
              <div className="lp-num">{t("sitemap_seo_files")}</div>
              <div className="lp-files">
                {seoFiles.map((file) => (
                  <Link key={file.href} href={file.href} className="lp-file">
                    <div>
                      <h2 className="lp-h3">{file.label}</h2>
                      <p>{file.description}</p>
                    </div>
                    <span className="lp-oc-go">{t("sitemap_view")}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="lp-panel">
              <div className="lp-num">{t("sitemap_blocked_label")}</div>
              <h2 className="lp-h3">{t("sitemap_blocked_heading")}</h2>
              <p className="lp-mut lp-panel-text">{t("sitemap_blocked_desc")}</p>
              <ul className="lp-tags">
                {crawlerBlockedPaths.map((path) => (
                  <li key={path}>{path}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </PublicPageShell>
  );
}
