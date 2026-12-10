import Link from "next/link";
import type { ComponentType } from "react";
import { ArrowRight, Check } from "lucide-react";
import { PublicPageShell } from "@/components/public-page-shell";
import { BuilderMock } from "@/components/landing/builder-mock";
import { HeroGrid } from "@/components/landing/hero-grid";
import { LandingCopyProvider } from "@/components/landing/landing-copy-provider";
import { LandingDemoProvider } from "@/components/landing/landing-demo-provider";
import { SectionHead } from "@/components/landing/landing-section";
import { StreakMock } from "@/components/landing/streak-mock";
import { LANDING_COPY_EN } from "@/lib/landing-copy";
import {
  SEO_PAGES_BY_SLUG,
  type SeoComparisonTable,
  type SeoHeroMock,
  type SeoPage,
} from "@/lib/seo-pages";
import { getSiteUrl } from "@/lib/site-url";

/** Live mockups for the hero. "table" has none: the comparison sits there instead. */
const HERO_MOCKS: Record<Exclude<SeoHeroMock, "table">, { Mock: ComponentType; hint: string }> = {
  grid: {
    Mock: HeroGrid,
    hint: "This is a live demo. Tap any square to check in or undo, or move around with the arrow keys.",
  },
  builder: {
    Mock: BuilderMock,
    hint: "A working copy of the habit form. Change the number of check-ins, name each one, and tick today's.",
  },
  streak: {
    Mock: StreakMock,
    hint: "Tap a day to fill or clear it, and watch the current and best streak recount.",
  },
};

/**
 * The English-only SEO pages (/about, /features, /compare, …). Same look and
 * live demo as the home page; the copy and the mockup labels stay in English
 * whatever the app language is. `anchorKey` is "today" for the demo data.
 */
export function SeoMarketingPage({ page, anchorKey }: { page: SeoPage; anchorKey: string }) {
  const siteUrl = getSiteUrl();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: page.metaTitle,
    description: page.metaDescription,
    url: `${siteUrl}${page.path}`,
    isPartOf: {
      "@type": "WebSite",
      name: "ImproTrack",
      url: siteUrl,
    },
    about: page.keywords,
  };
  const hero = page.heroMock === "table" ? null : HERO_MOCKS[page.heroMock];
  const cta = LANDING_COPY_EN.cta;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LandingCopyProvider locale="en">
        <LandingDemoProvider anchorKey={anchorKey}>
          <PublicPageShell>
            <div lang="en" dir="ltr">
              <section className="lp-hero" aria-labelledby="lp-seo-title">
                <div className="lp-w">
                  <div className="lp-hero-top">
                    <div>
                      <nav aria-label="Breadcrumb" className="lp-crumbs">
                        <ol>
                          <li>
                            <Link href="/">Home</Link>
                          </li>
                          <li aria-current="page">{page.navLabel}</li>
                        </ol>
                      </nav>
                      <div className="lp-num">{page.eyebrow}</div>
                      <h1 id="lp-seo-title" className="pub-display lp-h1 lp-h1-seo">
                        {page.heroTitle}
                      </h1>
                    </div>
                    <div>
                      <p className="lp-lead">{page.heroDescription}</p>
                      <div className="lp-ctas">
                        <Link href={page.primaryCta.href} className="lp-btn lp-btn-p">
                          {page.primaryCta.label}
                          <ArrowRight size={18} aria-hidden="true" />
                        </Link>
                        <Link href={page.secondaryCta.href} className="lp-btn lp-btn-o">
                          {page.secondaryCta.label}
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>

                {hero ? (
                  <div className="lp-stage">
                    <div className="lp-w">
                      <hero.Mock />
                      <p className="lp-hint">{hero.hint}</p>
                    </div>
                  </div>
                ) : null}
              </section>

              {page.comparison ? <ComparisonSection comparison={page.comparison} /> : null}

              <section className="lp-sec" aria-label="In short">
                <ol className="lp-w lp-tri lp-proof">
                  {page.proofPoints.map((point, index) => (
                    <li key={point.title}>
                      <span className="lp-step" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h2 className="lp-h3">{point.title}</h2>
                      <p>{point.body}</p>
                    </li>
                  ))}
                </ol>
              </section>

              <section className="lp-sec lp-tint" aria-label="In detail">
                <div className="lp-w lp-rows">
                  {page.sections.map((section) => (
                    <article className="lp-row" key={section.title}>
                      <div>
                        <div className="lp-num">{section.eyebrow}</div>
                        <h2 className="pub-display lp-h2 lp-h2-row">{section.title}</h2>
                      </div>
                      <div>
                        <p>{section.body}</p>
                        {section.bullets ? (
                          <ul className="lp-checks">
                            {section.bullets.map((bullet) => (
                              <li key={bullet}>
                                <Check size={16} strokeWidth={2.6} aria-hidden="true" />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <section className="lp-sec" aria-labelledby="lp-seo-inside">
                <div className="lp-w">
                  <SectionHead
                    titleId="lp-seo-inside"
                    eyebrow="What's inside"
                    title="Built for the everyday loop of tracking, reviewing, and adjusting."
                    lead="The short version. The home page tours every screen with a live demo."
                  />
                  <div className={page.featureGrid.length % 3 === 0 ? "lp-more" : "lp-ov"}>
                    {page.featureGrid.map((feature) => (
                      <div className="lp-mc" key={feature.title}>
                        <h3 className="lp-h3">{feature.title}</h3>
                        <p>{feature.body}</p>
                      </div>
                    ))}
                  </div>
                  <Link href="/#grid" className="lp-more-link">
                    Take the full tour
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </section>

              <section className="lp-sec lp-tint" aria-labelledby="lp-seo-faq">
                <div className="lp-w">
                  <SectionHead
                    titleId="lp-seo-faq"
                    title="Quick answers"
                    lead="Short answers about this side of ImproTrack."
                  />
                  <div className="lp-faq">
                    {page.faqs.map((faq, index) => (
                      <details key={faq.question} open={index === 0}>
                        <summary>{faq.question}</summary>
                        <p>{faq.answer}</p>
                      </details>
                    ))}
                  </div>
                </div>
              </section>

              <section className="lp-sec" aria-labelledby="lp-seo-related">
                <div className="lp-w">
                  <div className="lp-rel-head">
                    <h2 id="lp-seo-related" className="pub-display lp-h2 lp-h2-row">
                      Keep exploring
                    </h2>
                    <Link href="/sitemap" className="lp-more-link">
                      All pages
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                  <div className="lp-rel">
                    {page.relatedSlugs.map((slug) => {
                      const related = SEO_PAGES_BY_SLUG[slug];
                      return (
                        <Link key={slug} href={related.path} className="lp-oc">
                          <h3 className="lp-h3">{related.routeTitle}</h3>
                          <p>{related.routeDescription}</p>
                          <span className="lp-oc-go">
                            Read more
                            <ArrowRight size={16} aria-hidden="true" />
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </section>

              <section className="lp-sec lp-cta" aria-labelledby="lp-seo-cta">
                <div className="lp-w">
                  <h2 id="lp-seo-cta" className="pub-display lp-cta-title">
                    {cta.title}
                  </h2>
                  <p>{cta.lead}</p>
                  <Link href="/dashboard" className="lp-btn lp-btn-inv">
                    {cta.button}
                    <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                </div>
              </section>
            </div>
          </PublicPageShell>
        </LandingDemoProvider>
      </LandingCopyProvider>
    </>
  );
}

function ComparisonSection({ comparison }: { comparison: SeoComparisonTable }) {
  return (
    <section className="lp-sec lp-sec-tight" id="table" aria-labelledby="lp-seo-table">
      <div className="lp-w">
        <SectionHead
          titleId="lp-seo-table"
          eyebrow="Side by side"
          title="How the tracker styles differ"
          lead="What each kind of tool is built for, and where it starts to get in the way of a daily habit."
        />
        <div className="lp-scroll">
          <table className="lp-table lp-table-text">
            <caption className="sr-only">ImproTrack compared with other habit tracker styles</caption>
            <thead>
              <tr>
                <td />
                {comparison.columns.map((column, index) => (
                  <th key={column} scope="col" className={index === 0 ? "is-us" : ""}>
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparison.rows.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  {row.cells.map((cell, index) => (
                    <td key={comparison.columns[index]} className={index === 0 ? "is-us" : ""}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="lp-table-note">{comparison.note}</p>
      </div>
    </section>
  );
}
