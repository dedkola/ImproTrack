"use client";

import Link from "next/link";
import {
  Accessibility,
  Activity,
  Archive,
  ArchiveRestore,
  ArrowRight,
  CalendarDays,
  CalendarRange,
  CalendarSearch,
  ChartLine,
  Check,
  CircleCheckBig,
  Flame,
  GripVertical,
  History,
  Languages,
  Layers,
  LayoutGrid,
  ListChecks,
  MousePointerClick,
  Palette,
  PanelLeft,
  Pill,
  Play,
  RefreshCw,
  Scale,
  ShieldCheck,
  Smartphone,
  Split,
  SquarePlus,
  ToggleRight,
  TrendingUp,
  Trophy,
  Undo2,
  UserRound,
} from "lucide-react";
import { PublicPageShell } from "@/components/public-page-shell";
import { VideoPoster } from "@/components/video-poster";
import { HeroGrid } from "@/components/landing/hero-grid";
import {
  LandingCopyProvider,
  useLandingCopy,
} from "@/components/landing/landing-copy-provider";
import { LandingDemoProvider } from "@/components/landing/landing-demo-provider";
import { SectionHead, SectionPoints } from "@/components/landing/landing-section";
import {
  LazyArchiveMock,
  LazyBuilderMock,
  LazyEverywhereMock,
  LazyGridMock,
  LazyHabitPageMock,
  LazyStatsMock,
  LazyStreakMock,
} from "@/components/landing/lazy-mock";

const OVERVIEW_ICONS = [LayoutGrid, ListChecks, Flame, Activity, ChartLine, Archive, Palette, Smartphone];
const OVERVIEW_TARGETS = ["#grid", "#habits", "#streaks", "#page", "#stats", "#archive", "#habits", "#everywhere"];
const MARQUEE_ICONS = [Flame, Pill, CalendarDays, ArchiveRestore, SquarePlus, Trophy, Languages, RefreshCw];
const MORE_ICONS = [PanelLeft, Undo2, Scale, RefreshCw, UserRound, Accessibility];

/** The public home page. `anchorKey` is "today" for the demo data. */
export function MarketingHome({ anchorKey }: { anchorKey: string }) {
  return (
    <LandingCopyProvider>
      <LandingDemoProvider anchorKey={anchorKey}>
        <PublicPageShell>
          <LandingContent />
        </PublicPageShell>
      </LandingDemoProvider>
    </LandingCopyProvider>
  );
}

function LandingContent() {
  const copy = useLandingCopy();

  return (
    <>
      <section className="lp-hero" aria-labelledby="lp-hero-title">
        <div className="lp-w">
          <div className="lp-hero-top">
            <h1 id="lp-hero-title" className="pub-display lp-h1">
              {copy.hero.title}
            </h1>
            <div>
              <p className="lp-lead">{copy.hero.lead}</p>
              <div className="lp-ctas">
                <Link href="/dashboard" className="lp-btn lp-btn-p">
                  {copy.hero.ctaPrimary}
                  <ArrowRight size={18} className="rtl:rotate-180" aria-hidden="true" />
                </Link>
                <a href="#grid" className="lp-btn lp-btn-o">
                  {copy.hero.ctaSecondary}
                </a>
              </div>
            </div>
          </div>
          <ul className="lp-facts">
            {copy.hero.facts.map((fact) => (
              <li key={fact}>
                <Check size={16} strokeWidth={2.6} aria-hidden="true" />
                {fact}
              </li>
            ))}
          </ul>
        </div>

        <div className="lp-stage">
          <div className="lp-w">
            <HeroGrid />
            <p className="lp-hint">{copy.hero.hint}</p>
            <div className="lp-mq" aria-hidden="true">
              <div className="lp-mq-t">
                {[0, 1].map((pass) =>
                  copy.marquee.map((chip, index) => {
                    const Icon = MARQUEE_ICONS[index] ?? Flame;
                    return (
                      <div className="lp-chip" key={`${pass}-${chip.k}`}>
                        <span className="lp-chip-ic">
                          <Icon size={18} />
                        </span>
                        <div>
                          <small>{chip.k}</small>
                          <b>{chip.b}</b>
                          <small>{chip.s}</small>
                        </div>
                      </div>
                    );
                  }),
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="lp-sec" id="overview" aria-labelledby="lp-overview-title">
        <div className="lp-w">
          <SectionHead titleId="lp-overview-title" title={copy.overview.title} lead={copy.overview.lead} />
          <div className="lp-ov">
            {copy.overview.cards.map((card, index) => {
              const Icon = OVERVIEW_ICONS[index] ?? LayoutGrid;
              return (
                <a key={card.title} className="lp-oc" href={OVERVIEW_TARGETS[index] ?? "#grid"}>
                  <span className="lp-oi" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <h3 className="lp-h3">{card.title}</h3>
                  <p>{card.body}</p>
                  <div className="lp-nums">
                    {card.stats.map((stat, statIndex) => (
                      <div key={statIndex}>
                        <b>{stat.v}</b>
                        <span>{stat.l}</span>
                      </div>
                    ))}
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <section className="lp-sec lp-tint" id="grid" aria-labelledby="lp-grid-title">
        <div className="lp-w">
          <SectionHead
            titleId="lp-grid-title"
            badge="1"
            eyebrow={copy.grid.eyebrow}
            title={copy.grid.title}
            lead={copy.grid.lead}
          />
          <LazyGridMock />
          <SectionPoints
            points={copy.grid.points}
            icons={[MousePointerClick, GripVertical, History]}
          />
        </div>
      </section>

      <section className="lp-sec" id="habits" aria-labelledby="lp-habits-title">
        <div className="lp-w">
          <SectionHead
            titleId="lp-habits-title"
            badge="2"
            eyebrow={copy.builder.eyebrow}
            title={copy.builder.title}
            lead={copy.builder.lead}
          />
          <LazyBuilderMock />
          <SectionPoints
            points={copy.builder.points}
            icons={[ListChecks, CircleCheckBig, Palette]}
          />
        </div>
      </section>

      <section className="lp-sec" id="streaks" aria-labelledby="lp-streaks-title">
        <div className="lp-w">
          <SectionHead
            titleId="lp-streaks-title"
            badge="3"
            eyebrow={copy.streaks.eyebrow}
            title={copy.streaks.title}
            lead={copy.streaks.lead}
          />
          <LazyStreakMock />
          <SectionPoints
            points={copy.streaks.points}
            icons={[MousePointerClick, ToggleRight, Layers]}
          />
        </div>
      </section>

      <section className="lp-sec lp-tint" id="page" aria-labelledby="lp-page-title">
        <div className="lp-w">
          <SectionHead
            titleId="lp-page-title"
            badge="4"
            eyebrow={copy.page.eyebrow}
            title={copy.page.title}
            lead={copy.page.lead}
          />
          <LazyHabitPageMock />
          <SectionPoints points={copy.page.points} icons={[TrendingUp, CalendarRange, Split]} />
        </div>
      </section>

      <section className="lp-sec" id="stats" aria-labelledby="lp-stats-title">
        <div className="lp-w">
          <SectionHead
            titleId="lp-stats-title"
            badge="5"
            eyebrow={copy.stats.eyebrow}
            title={copy.stats.title}
            lead={copy.stats.lead}
          />
          <LazyStatsMock />
          <SectionPoints
            points={copy.stats.points}
            icons={[CalendarSearch, Trophy, CalendarDays]}
          />
        </div>
      </section>

      <section className="lp-sec lp-tint" id="archive" aria-labelledby="lp-archive-title">
        <div className="lp-w">
          <SectionHead
            titleId="lp-archive-title"
            badge="6"
            eyebrow={copy.archive.eyebrow}
            title={copy.archive.title}
            lead={copy.archive.lead}
          />
          <LazyArchiveMock />
          <SectionPoints
            points={copy.archive.points}
            icons={[Undo2, ArchiveRestore, ShieldCheck]}
          />
        </div>
      </section>

      <section className="lp-sec" id="everywhere" aria-labelledby="lp-everywhere-title">
        <div className="lp-w">
          <SectionHead
            titleId="lp-everywhere-title"
            badge="7"
            eyebrow={copy.everywhere.eyebrow}
            title={copy.everywhere.title}
            lead={copy.everywhere.lead}
          />
          <LazyEverywhereMock />
        </div>
      </section>

      <section className="lp-sec lp-tint" id="more" aria-labelledby="lp-more-title">
        <div className="lp-w">
          <SectionHead titleId="lp-more-title" title={copy.more.title} lead={copy.more.lead} />
          <div className="lp-more">
            {copy.more.cards.map((card, index) => {
              const Icon = MORE_ICONS[index] ?? Check;
              return (
                <div className="lp-mc" key={card.title}>
                  <span className="lp-oi" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <h3 className="lp-h3">{card.title}</h3>
                  <ul>
                    {card.items.map((item) => (
                      <li key={item}>
                        <Check size={15} strokeWidth={2.6} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
          <ul className="lp-tags">
            {copy.more.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="lp-sec" id="compare" aria-labelledby="lp-compare-title">
        <div className="lp-w">
          <SectionHead titleId="lp-compare-title" title={copy.compare.title} lead={copy.compare.lead} />
          <div className="lp-scroll">
            <table className="lp-table">
              <thead>
                <tr>
                  <td />
                  {copy.compare.columns.map((column, index) => (
                    <th key={column} scope="col" className={index === 0 ? "is-us" : ""}>
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {copy.compare.rows.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    {row.cells.map((cell, index) => (
                      <td
                        key={index}
                        className={`${index === 0 ? "is-us" : ""}${cell === false ? " is-no" : ""}`}
                      >
                        {cell === true ? (
                          <>
                            <Check size={20} strokeWidth={2.6} aria-hidden="true" />
                            <span className="sr-only">{copy.compare.yes}</span>
                          </>
                        ) : cell === false ? (
                          <>
                            <span aria-hidden="true">—</span>
                            <span className="sr-only">{copy.compare.no}</span>
                          </>
                        ) : (
                          cell
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="lp-mut" style={{ fontSize: 13, marginTop: 12 }}>
            {copy.compare.note}
          </p>
        </div>
      </section>

      <section className="lp-sec lp-vid" id="demo" aria-labelledby="lp-video-title">
        <div className="lp-w">
          <SectionHead
            titleId="lp-video-title"
            badge={<Play size={14} />}
            eyebrow={copy.video.eyebrow}
            title={copy.video.title}
            lead={copy.video.lead}
          />
          <VideoPoster
            videoId="hquPsAtyrPM"
            title={copy.video.videoTitle}
            playLabel={copy.video.play}
            posterSrc="/brand/global-statistic.png"
          />
        </div>
      </section>

      <section className="lp-sec" id="faq" aria-labelledby="lp-faq-title">
        <div className="lp-w">
          <SectionHead titleId="lp-faq-title" title={copy.faq.title} lead={copy.faq.lead} />
          <div className="lp-faq">
            {copy.faq.items.map((item, index) => (
              <details key={item.q} open={index === 0}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="lp-sec lp-cta" id="start" aria-labelledby="lp-cta-title">
        <div className="lp-w">
          <h2 id="lp-cta-title" className="pub-display lp-cta-title">
            {copy.cta.title}
          </h2>
          <p>{copy.cta.lead}</p>
          <Link href="/dashboard" className="lp-btn lp-btn-inv">
            {copy.cta.button}
            <ArrowRight size={18} className="rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
