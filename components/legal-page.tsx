"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PublicPageShell } from "@/components/public-page-shell";
import { useTranslation } from "@/components/i18n-provider";

export type LegalSection = {
  title: string;
  paragraphs: string[];
};

export type LegalHighlight = {
  label: string;
  value: string;
};

type LegalPageProps = {
  eyebrow: string;
  title: string;
  intro: string;
  lastUpdated: string;
  highlights: LegalHighlight[];
  sections: LegalSection[];
};

export function LegalPage({
  eyebrow,
  title,
  intro,
  lastUpdated,
  highlights,
  sections,
}: LegalPageProps) {
  const { t } = useTranslation();
  const pathname = usePathname();
  const legalLinks = [
    { href: "/privacy", label: t("footer_privacy") },
    { href: "/terms", label: t("footer_terms") },
  ];

  return (
    <PublicPageShell>
      <section className="lp-hero" aria-labelledby="lp-legal-title">
        <div className="lp-w">
          <div className="lp-legal-top">
            <div>
              <div className="lp-num">{eyebrow}</div>
              <h1 id="lp-legal-title" className="pub-display lp-h1 lp-h1-seo">
                {title}
              </h1>
              <p className="lp-lead lp-legal-intro">{intro}</p>
            </div>

            <aside className="lp-legal-meta">
              <span>{t("legal_last_updated")}</span>
              <b>{lastUpdated}</b>
              <span>{t("legal_quick_links")}</span>
              <div className="lp-legal-links">
                {legalLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={pathname === link.href ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </aside>
          </div>

          <div className="lp-more lp-legal-hl">
            {highlights.map((highlight) => (
              <div className="lp-mc" key={highlight.label}>
                <span className="lp-legal-label">{highlight.label}</span>
                <p className="lp-legal-value">{highlight.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="lp-sec">
        <div className="lp-w">
          <div className="lp-legal-body">
            {sections.map((section, index) => (
              <article className="lp-legal-sec" key={section.title}>
                <span className="lp-step" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="pub-display lp-h2 lp-h2-row">{section.title}</h2>
                {section.paragraphs.map((paragraph, paragraphIndex) => (
                  <p key={paragraphIndex}>{paragraph}</p>
                ))}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="lp-sec lp-tint lp-sec-tight lp-legal-foot">
        <div className="lp-w">
          <p>{t("legal_contact")}</p>
          <div className="lp-legal-links">
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PublicPageShell>
  );
}
