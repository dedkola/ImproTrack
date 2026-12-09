"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { HomeHabitMatrix } from "@/components/home-habit-matrix";
import { PublicPageShell } from "@/components/public-page-shell";
import { PUBLIC_NAV_LINKS } from "@/lib/public-nav";
import { useTranslation } from "@/components/i18n-provider";
import { VideoPoster } from "@/components/video-poster";

const CONTAINER = "mx-auto max-w-[1120px] px-4 sm:px-6 md:px-12 md:box-content";

/** Average completion per weekday (Mon → Sun) for the rhythm card. */
const RHYTHM_BARS = [78, 92, 64, 84, 70, 38, 30];
const SLOT_COLOR = "#C98A2B";

/** Renders "[...]" in a translated title as the accent-coloured phrase. */
function AccentTitle({ text }: { text: string }) {
  const parts = text.split(/\[(.+?)\]/);
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <span key={index} className="text-(--pub-accent-text)">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

export function MarketingHome() {
  const { t } = useTranslation();

  const steps = [
    { n: "01", title: t("home_step_create_title"), body: t("home_step_create_body") },
    { n: "02", title: t("home_step_checkin_title"), body: t("home_step_checkin_body") },
    { n: "03", title: t("home_step_review_title"), body: t("home_step_review_body") },
  ];

  const slots = [
    { label: t("home_bento_slot_morning"), done: true },
    { label: t("home_bento_slot_midday"), done: true },
    { label: t("home_bento_slot_evening"), done: false },
  ];

  const comparisons = [
    { label: t("home_vs_todo_label"), body: t("home_vs_todo_body") },
    { label: t("home_vs_sheet_label"), body: t("home_vs_sheet_body") },
    { label: t("home_vs_streak_label"), body: t("home_vs_streak_body") },
    { label: t("home_vs_suite_label"), body: t("home_vs_suite_body") },
  ];

  return (
    <PublicPageShell navLinks={PUBLIC_NAV_LINKS}>
      {/* Hero */}
      <section className="px-4 pt-10 text-center sm:px-6 md:px-12 md:pt-16 lg:pt-24">
        <div className="mx-auto max-w-[980px]">
          <h1 className="pub-display pub-h1">
            <AccentTitle text={t("home_hero_title_b")} />
          </h1>
          <p className="mx-auto mt-6 max-w-[34em] text-[16px] leading-relaxed text-(--pub-muted) sm:text-[18px] lg:text-[20px]">
            {t("home_hero_desc")}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/dashboard" className="pub-btn pub-btn-solid">
              {t("home_open_dashboard")}
            </Link>
            <a href="#demo" className="pub-btn pub-btn-outline">
              <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" className="rtl:-scale-x-100">
                <path d="M7 4.5v15l13-7.5z" fill="var(--pub-accent-text)" />
              </svg>
              {t("home_watch_demo")}
            </a>
          </div>
        </div>

        <HomeHabitMatrix />
      </section>

      {/* How it works */}
      <section className="pb-10 pt-16 md:pb-16 md:pt-24 lg:pt-28">
        <ol className={`${CONTAINER} grid gap-8 md:grid-cols-3 lg:gap-12`}>
          {steps.map((step) => (
            <li key={step.n} className="border-t-2 border-(--pub-ink) pt-[18px]">
              <p className="pub-display text-[14px] font-semibold text-(--pub-accent-text)">
                {step.n}
              </p>
              <h2 className="pub-display mt-2 text-[26px] leading-[1.1] tracking-[-0.03em] lg:text-[34px]">
                {step.title}
              </h2>
              <p className="mt-2.5 text-[16px] leading-relaxed text-(--pub-muted)">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Feature bento */}
      <section className="pb-16 pt-6 md:pb-28 md:pt-10">
        <div className={CONTAINER}>
          <h2 className="pub-display pub-h2-lg max-w-[14em]">{t("home_bento_title")}</h2>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <article className="pub-tint-violet flex flex-wrap items-center gap-6 rounded-3xl p-7 md:col-span-2">
              <div className="min-w-0 flex-[1_1_240px]">
                <h3 className="pub-display text-[26px] tracking-[-0.02em]">
                  {t("home_bento_slots_title")}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-(--pub-muted)">
                  {t("home_bento_slots_body")}
                </p>
              </div>
              <div
                aria-hidden="true"
                className="min-w-0 flex-[1_1_260px] rounded-2xl bg-(--pub-surface) p-[18px] shadow-[0_8px_24px_rgba(76,29,149,0.1)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <b className="text-[15px]">{t("home_demo_habit_vitamins")}</b>
                  <span
                    className="rounded-full px-2 py-0.5 text-[12px] font-semibold"
                    style={{
                      background: `color-mix(in srgb, ${SLOT_COLOR} 16%, transparent)`,
                      color: `color-mix(in srgb, ${SLOT_COLOR} 72%, var(--pub-ink))`,
                    }}
                  >
                    {t("home_bento_slots_progress", { done: "2", total: "3" })}
                  </span>
                </div>
                <div className="mt-3.5 grid grid-cols-3 gap-2 text-[13px] font-semibold">
                  {slots.map((slot) => (
                    <span
                      key={slot.label}
                      className={`flex items-center justify-center gap-1 truncate rounded-[10px] p-2.5 text-center ${
                        slot.done ? "text-white" : "border-[1.5px] border-dashed border-[#D6B27A]"
                      }`}
                      style={slot.done ? { background: SLOT_COLOR } : undefined}
                    >
                      {slot.label}
                      {slot.done ? <Check className="h-3.5 w-3.5 flex-none" strokeWidth={3} /> : null}
                    </span>
                  ))}
                </div>
              </div>
            </article>

            <article className="pub-band flex flex-col justify-between gap-5 rounded-3xl p-7">
              <div aria-hidden="true" className="flex h-24 items-end gap-1.5">
                {RHYTHM_BARS.map((value, index) => (
                  <span
                    key={index}
                    className="flex-1 rounded-t-md rounded-b-sm"
                    style={{ height: `${value}%`, background: index < 5 ? "#A78BFA" : "#475569" }}
                  />
                ))}
              </div>
              <div>
                <h3 className="pub-display text-[24px] tracking-[-0.02em]">
                  {t("home_bento_rhythm_title")}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-(--pub-band-muted)">
                  {t("home_bento_rhythm_body")}
                </p>
              </div>
            </article>

            <article className="pub-tint-blue rounded-3xl p-7">
              <h3 className="pub-display text-[24px] tracking-[-0.02em]">
                {t("home_bento_archive_title")}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-(--pub-muted)">
                {t("home_bento_archive_body")}
              </p>
              <div
                aria-hidden="true"
                className="mt-[18px] flex items-center justify-between gap-2.5 rounded-[14px] border border-(--pub-border) bg-(--pub-surface) px-3.5 py-3"
              >
                <span className="min-w-0 truncate text-[14px] font-semibold">
                  {t("home_demo_habit_ride")}{" "}
                  <span className="font-medium text-(--pub-subtle)">
                    · {t("home_bento_archive_checkins", { count: "5" })}
                  </span>
                </span>
                <span className="flex-none text-[13px] font-semibold text-(--pub-accent-text)">
                  {t("archive_restore")}
                </span>
              </div>
            </article>

            <article className="pub-tint-green rounded-3xl p-7">
              <h3 className="pub-display text-[24px] tracking-[-0.02em]">
                {t("home_bento_streak_title")}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-(--pub-muted)">
                {t("home_bento_streak_body")}
              </p>
              <dl className="mt-[18px] flex gap-5">
                <div className="flex flex-col-reverse">
                  <dt className="text-[12px] text-(--pub-muted)">{t("habit_current_streak")}</dt>
                  <dd className="pub-display text-[30px] leading-none">14</dd>
                </div>
                <div className="flex flex-col-reverse">
                  <dt className="text-[12px] text-(--pub-muted)">{t("tracker_hit_rate")}</dt>
                  <dd className="pub-display text-[30px] leading-none">92%</dd>
                </div>
              </dl>
            </article>

            <article className="pub-tint-amber rounded-3xl p-7">
              <h3 className="pub-display text-[24px] tracking-[-0.02em]">
                {t("home_bento_sync_title")}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-(--pub-muted)">
                {t("home_bento_sync_body")}
              </p>
              <ul className="mt-[18px] flex flex-wrap gap-2 text-[13px] font-semibold">
                {["Google", "PWA", t("theme_dark")].map((chip) => (
                  <li
                    key={chip}
                    className="rounded-full border border-(--pub-border) bg-(--pub-surface) px-3 py-1.5"
                  >
                    {chip}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* Video */}
      <section id="demo" className="pub-band scroll-mt-20 py-14 md:py-20 lg:py-28">
        <div className={`${CONTAINER} flex flex-wrap items-center gap-8 md:gap-12 lg:gap-16`}>
          <div className="min-w-0 flex-[1_1_320px]">
            <p className="text-[14px] font-semibold text-(--pub-band-label)">
              {t("home_video_eyebrow")}
            </p>
            <h2 className="pub-display pub-h2 mt-2.5">{t("home_video_title")}</h2>
            <p className="mt-4 text-[16px] leading-relaxed text-(--pub-band-muted)">
              {t("home_video_desc")}
            </p>
          </div>
          <div className="min-w-0 flex-[1.6_1_420px]">
            <VideoPoster
              videoId="hquPsAtyrPM"
              title={t("home_video_title")}
              playLabel={t("home_watch_demo")}
              posterSrc="/brand/global-statistic.png"
            />
          </div>
        </div>
      </section>

      {/* Comparison teaser */}
      <section className="py-16 md:py-28">
        <div className={CONTAINER}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="pub-display pub-h2 max-w-[13em]">{t("home_vs_title")}</h2>
            <Link
              href="/compare"
              className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-(--pub-accent-text) hover:underline"
            >
              {t("home_vs_link")}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {comparisons.map((item) => (
              <div key={item.label} className="rounded-[18px] border border-(--pub-border) p-[22px]">
                <p className="text-[13px] font-semibold text-(--pub-subtle)">{item.label}</p>
                <p className="mt-2 text-[16px] leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-16 md:pb-28">
        <div className={CONTAINER}>
          <div className="pub-cta rounded-[32px] px-6 py-10 text-center sm:px-10 md:px-20 md:py-20">
            <h2 className="pub-display pub-h2-lg mx-auto max-w-[15em]">{t("home_ready_title")}</h2>
            <p className="mx-auto mt-[18px] max-w-[32em] text-[17px] leading-relaxed text-[#ede9fe]">
              {t("home_ready_desc_b")}
            </p>
            <Link href="/dashboard" className="pub-btn pub-btn-light mt-8">
              {t("home_open_dashboard")}
            </Link>
          </div>
        </div>
      </section>
    </PublicPageShell>
  );
}
