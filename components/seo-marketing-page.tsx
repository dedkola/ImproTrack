import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { PublicPageShell } from "@/components/public-page-shell";
import { PUBLIC_NAV_LINKS } from "@/lib/public-nav";
import {
  SEO_PAGES_BY_SLUG,
  type SeoPage,
  type SeoPageSlug,
} from "@/lib/seo-pages";
import { getSiteUrl } from "@/lib/site-url";

const CONTAINER = "mx-auto max-w-[1200px] px-4 sm:px-6 md:px-12 md:box-content";

/** Intrinsic sizes of the screenshots used as SEO hero images. */
const HERO_IMAGE_SIZES: Record<string, { width: number; height: number }> = {
  "/brand/dashboard-shot.png": { width: 3274, height: 1494 },
  "/brand/global-statistic.png": { width: 3230, height: 2038 },
  "/brand/stats-shot.png": { width: 3262, height: 2044 },
};
const FALLBACK_IMAGE_SIZE = { width: 1600, height: 1000 };

const SECTION_TINTS = ["pub-tint-violet", "pub-tint-green", "pub-tint-amber"];

function RelatedPageCard({ slug }: { slug: SeoPageSlug }) {
  const page = SEO_PAGES_BY_SLUG[slug];

  return (
    <Link
      href={page.path}
      className="pub-link-card pub-tint-violet flex h-full flex-col gap-2 rounded-3xl border border-transparent p-[26px]"
    >
      <span className="pub-display text-[20px] tracking-[-0.01em]">{page.routeTitle}</span>
      <span className="flex-1 text-[14px] leading-relaxed text-(--pub-muted)">
        {page.routeDescription}
      </span>
      <span className="mt-1 inline-flex items-center gap-1.5 text-[14px] font-semibold text-(--pub-accent-text)">
        Read more
        <ArrowRight className="h-4 w-4 rtl:rotate-180" strokeWidth={2} aria-hidden="true" />
      </span>
    </Link>
  );
}

export function SeoMarketingPage({ page }: { page: SeoPage }) {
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
  const heroImageSize = HERO_IMAGE_SIZES[page.heroImage] ?? FALLBACK_IMAGE_SIZE;
  const comparison = page.comparison;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PublicPageShell navLinks={PUBLIC_NAV_LINKS}>
        {/* Hero */}
        <section className="pb-10 pt-7 md:pb-16 md:pt-12">
          <div className={CONTAINER}>
            <nav aria-label="Breadcrumb" className="text-[13px] text-(--pub-subtle)">
              <ol className="flex flex-wrap items-center gap-1.5">
                <li>
                  <Link href="/" className="hover:text-(--pub-ink)">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="font-medium text-(--pub-ink)">
                  {page.navLabel}
                </li>
              </ol>
            </nav>

            <div className="mt-5 grid items-center gap-8 md:mt-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
              <div className="min-w-0">
                <p className="pub-pill-label">{page.eyebrow}</p>
                <h1 className="pub-display pub-h1-page mt-[18px] max-w-[13em]">
                  {page.heroTitle}
                </h1>
                <p className="mt-[18px] max-w-[34em] text-[16px] leading-relaxed text-(--pub-muted) sm:text-[18px]">
                  {page.heroDescription}
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link href={page.primaryCta.href} className="pub-btn pub-btn-solid">
                    {page.primaryCta.label}
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" strokeWidth={2} aria-hidden="true" />
                  </Link>
                  <Link href={page.secondaryCta.href} className="pub-btn pub-btn-outline">
                    {page.secondaryCta.label}
                  </Link>
                </div>
              </div>

              <figure className="pub-tint-blue min-w-0 rounded-3xl border border-(--pub-line) p-3 sm:p-4 lg:p-6">
                <Image
                  src={page.heroImage}
                  alt={page.heroImageAlt}
                  width={heroImageSize.width}
                  height={heroImageSize.height}
                  priority
                  sizes="(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 100vw"
                  className="pub-shot"
                />
              </figure>
            </div>
          </div>
        </section>

        {/* Proof points as numbered steps */}
        <section className="py-8 md:py-12">
          <ol className={`${CONTAINER} grid gap-6 md:grid-cols-3 md:gap-10`}>
            {page.proofPoints.map((point, index) => (
              <li key={point.title} className="border-t-2 border-(--pub-ink) pt-4">
                <p className="pub-display text-[14px] font-semibold text-(--pub-accent-text)">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h2 className="pub-display mt-1.5 text-[22px] tracking-[-0.03em]">{point.title}</h2>
                <p className="mt-1.5 text-[15px] leading-relaxed text-(--pub-muted)">{point.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {comparison ? (
          <section id="table" className="scroll-mt-20 pb-14 pt-6 md:pb-20 md:pt-10">
            <div className={CONTAINER}>
              <p className="pub-eyebrow">Side by side</p>
              <h2 className="pub-display pub-h2 mt-2.5">How the tracker styles differ</h2>

              <div className="pub-table-scroll mt-7 rounded-3xl border border-(--pub-border)">
                <table className="w-full min-w-[880px] border-separate border-spacing-0 text-start text-[14px] leading-relaxed">
                  <caption className="sr-only">
                    ImproTrack compared with other habit tracker styles
                  </caption>
                  <thead>
                    <tr>
                      <th
                        scope="col"
                        className="sticky start-0 z-[1] w-[19%] border-b border-(--pub-border) [background:linear-gradient(var(--pub-chip),var(--pub-chip)),var(--pub-bg)] px-5 py-[18px] text-start text-[13px] font-semibold text-(--pub-subtle)"
                      >
                        Criteria
                      </th>
                      {comparison.columns.map((column, index) =>
                        index === 0 ? (
                          <th
                            key={column}
                            scope="col"
                            className="w-[24%] bg-(--pub-accent) px-5 py-[18px] text-start text-[15px] font-bold text-white"
                          >
                            <span className="inline-flex items-center gap-2">
                              <span className="h-2 w-2 rounded-full bg-white" aria-hidden="true" />
                              {column}
                            </span>
                          </th>
                        ) : (
                          <th
                            key={column}
                            scope="col"
                            className="border-b border-(--pub-border) bg-(--pub-chip) px-5 py-[18px] text-start text-[14px] font-semibold text-(--pub-ink-2)"
                          >
                            {column}
                          </th>
                        ),
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {comparison.rows.map((row, rowIndex) => {
                      const isLast = rowIndex === comparison.rows.length - 1;
                      const border = isLast ? "" : "border-b border-(--pub-line)";
                      return (
                        <tr key={row.label}>
                          <th
                            scope="row"
                            className={`${border} sticky start-0 z-[1] bg-(--pub-bg) px-5 py-[18px] text-start align-top font-semibold`}
                          >
                            {row.label}
                          </th>
                          {row.cells.map((cell, index) => (
                            <td
                              key={`${row.label}-${comparison.columns[index]}`}
                              className={`${border} px-5 py-[18px] align-top ${
                                index === 0
                                  ? "bg-(--pub-tint-violet) font-medium text-(--pub-ink-2)"
                                  : "text-(--pub-muted)"
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 max-w-[48em] text-[13px] leading-relaxed text-(--pub-subtle)">
                {comparison.note}
              </p>
            </div>
          </section>
        ) : null}

        {/* Sections as a tinted bento */}
        <section className="pb-14 pt-6 md:pb-24 md:pt-10">
          <div
            className={`${CONTAINER} grid gap-4 md:grid-cols-2 ${
              page.sections.length % 3 === 0 ? "lg:grid-cols-3" : ""
            }`}
          >
            {page.sections.map((section, index) => (
              <article
                key={section.title}
                className={`${SECTION_TINTS[index % SECTION_TINTS.length]} flex flex-col gap-3 rounded-3xl p-6 lg:p-9`}
              >
                <p className="pub-eyebrow">{section.eyebrow}</p>
                <h2 className="pub-display text-[24px] leading-[1.1] tracking-[-0.03em] lg:text-[30px]">
                  {section.title}
                </h2>
                <p className="text-[15px] leading-relaxed text-(--pub-muted)">{section.body}</p>
                {section.bullets ? (
                  <ul className="mt-1 space-y-2.5 text-[14px] leading-relaxed text-(--pub-muted)">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-(--pub-accent-text)"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            ))}
          </div>
        </section>

        {/* Feature grid in a dark band */}
        <section className="pub-band py-14 md:py-20 lg:py-26">
          <div className={`${CONTAINER} flex flex-wrap gap-8 lg:gap-20`}>
            <div className="min-w-0 flex-[1_1_320px]">
              <p className="text-[14px] font-semibold text-(--pub-band-label)">What&apos;s inside</p>
              <h2 className="pub-display pub-h2 mt-2.5">
                Built for the everyday loop of tracking, reviewing, and adjusting.
              </h2>
            </div>
            <div className="grid min-w-0 flex-[1.4_1_460px] gap-3 sm:grid-cols-2">
              {page.featureGrid.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-[20px] border border-(--pub-band-border) p-[22px]"
                >
                  <h3 className="pub-display text-[20px] tracking-[-0.02em]">{feature.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-(--pub-band-muted)">
                    {feature.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-14 md:py-22">
          <div className={`${CONTAINER} flex flex-wrap gap-6 lg:gap-20`}>
            <div className="min-w-0 flex-[1_1_300px]">
              <p className="pub-eyebrow">Questions</p>
              <h2 className="pub-display pub-h2 mt-2.5">Quick answers</h2>
            </div>
            <div className="min-w-0 flex-[2_1_480px] border-t border-(--pub-border)">
              {page.faqs.map((faq, index) => (
                <details
                  key={faq.question}
                  open={index === 0}
                  className="pub-faq border-b border-(--pub-border) py-1"
                >
                  <summary className="pub-display flex min-h-14 cursor-pointer items-center justify-between gap-4 py-2 text-[19px] tracking-[-0.01em]">
                    {faq.question}
                    <span
                      aria-hidden="true"
                      className="pub-faq-icon grid h-7 w-7 flex-none place-items-center rounded-full bg-(--pub-chip)"
                    >
                      <Plus className="h-4 w-4" strokeWidth={2} />
                    </span>
                  </summary>
                  <p className="mb-[18px] max-w-[40em] text-[15px] leading-relaxed text-(--pub-muted)">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Related pages */}
        <section className="pb-14 md:pb-22">
          <div className={CONTAINER}>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 className="pub-display text-[24px] tracking-[-0.03em] lg:text-[30px]">
                Keep exploring
              </h2>
              <Link
                href="/sitemap"
                className="inline-flex min-h-11 items-center gap-1.5 text-[14px] font-semibold text-(--pub-muted) hover:text-(--pub-ink)"
              >
                All pages
                <ArrowRight className="h-4 w-4 rtl:rotate-180" strokeWidth={2} aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {page.relatedSlugs.map((slug) => (
                <RelatedPageCard key={slug} slug={slug} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="pb-16 md:pb-26">
          <div className={CONTAINER}>
            <div className="pub-cta rounded-[32px] px-6 py-10 text-center sm:px-10 md:px-18 md:py-20">
              <h2 className="pub-display pub-h2-lg mx-auto max-w-[15em]">
                Start with one habit. Check it off today.
              </h2>
              <Link href="/dashboard" className="pub-btn pub-btn-light mt-7">
                Start tracking habits
              </Link>
            </div>
          </div>
        </section>
      </PublicPageShell>
    </>
  );
}
