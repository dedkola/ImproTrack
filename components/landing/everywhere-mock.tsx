"use client";

import { LayoutGrid, Share, SquarePlus } from "lucide-react";
import { useEffect, useState } from "react";
import { useLandingCopy } from "@/components/landing/landing-copy-provider";
import { useDemo } from "@/components/landing/landing-demo-provider";
import {
  DemoCell,
  Rich,
  resolveTabStop,
  useDemoText,
  useRovingGrid,
} from "@/components/landing/demo-ui";
import type { DemoHabit } from "@/components/landing/landing-demo";
import { LANGUAGES, type Locale } from "@/lib/i18n";

/** "Habits" and "Today" in each app language, for the language demo. */
const LANGUAGE_SAMPLES: Record<Locale, [string, string]> = {
  en: ["Habits", "Today"],
  es: ["Hábitos", "Hoy"],
  pt: ["Hábitos", "Hoje"],
  fr: ["Habitudes", "Aujourd'hui"],
  de: ["Gewohnheiten", "Heute"],
  it: ["Abitudini", "Oggi"],
  nl: ["Gewoontes", "Vandaag"],
  pl: ["Nawyki", "Dziś"],
  uk: ["Звички", "Сьогодні"],
  ru: ["Привычки", "Сегодня"],
  tr: ["Alışkanlıklar", "Bugün"],
  ar: ["العادات", "اليوم"],
  hi: ["आदतें", "आज"],
  "zh-CN": ["习惯", "今天"],
  "zh-TW": ["習慣", "今天"],
  ja: ["習慣", "今日"],
  ko: ["습관", "오늘"],
};

const SYNC_DAYS = 5;

/** Section 7: install, sync, languages and themes. */
export function EverywhereMock() {
  return (
    <div className="lp-ev">
      <InstallPanel />
      <SyncPanel />
      <LanguagePanel />
      <ThemePanel />
    </div>
  );
}

function InstallPanel() {
  const copy = useLandingCopy();
  const [platform, setPlatform] = useState<"ios" | "other">("ios");
  const stepIcons = [Share, SquarePlus, LayoutGrid];

  return (
    <div className="lp-panel">
      <div className="lp-ph">
        <h3 className="lp-h3">{copy.everywhere.installTitle}</h3>
        <div className="lp-seg" role="group" aria-label={copy.everywhere.platformLabel}>
          <button type="button" aria-pressed={platform === "ios"} onClick={() => setPlatform("ios")}>
            {copy.everywhere.iphone}
          </button>
          <button
            type="button"
            aria-pressed={platform === "other"}
            onClick={() => setPlatform("other")}
          >
            {copy.everywhere.android}
          </button>
        </div>
      </div>

      {platform === "ios" ? (
        <ol className="lp-steps">
          {copy.everywhere.iosSteps.map((step, index) => {
            const Icon = stepIcons[index] ?? LayoutGrid;
            return (
              <li key={step}>
                <span className="lp-steps-n" aria-hidden="true">
                  <Icon size={20} />
                </span>
                <span>
                  <Rich text={step} />
                </span>
              </li>
            );
          })}
        </ol>
      ) : (
        <div className="lp-dlg">
          <div className="lp-dlg-top">
            <img src="/logo.svg" alt="" width={36} height={36} />
            <div>
              <b>{copy.everywhere.dialogTitle}</b>
              <div className="lp-mut" style={{ fontSize: 14 }}>
                {copy.everywhere.dialogBody}
              </div>
            </div>
          </div>
          <div className="lp-dlg-acts" aria-hidden="true">
            <span className="lp-btn lp-btn-o lp-btn-sm">{copy.everywhere.dialogLater}</span>
            <span className="lp-btn lp-btn-p lp-btn-sm">{copy.everywhere.dialogInstall}</span>
          </div>
        </div>
      )}
      <p>{copy.everywhere.installNote}</p>
    </div>
  );
}

function SyncPanel() {
  const copy = useLandingCopy();
  const { revision } = useDemo();
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (revision === 0) return;
    setIsSaving(true);
    const timer = window.setTimeout(() => setIsSaving(false), 800);
    return () => window.clearTimeout(timer);
  }, [revision]);

  return (
    <div className="lp-panel">
      <div className="lp-ph">
        <h3 className="lp-h3">{copy.everywhere.syncTitle}</h3>
        <span className={`lp-sync${isSaving ? " is-busy" : ""}`} role="status">
          {isSaving ? copy.everywhere.saving : copy.everywhere.synced}
        </span>
      </div>
      <div className="lp-devs">
        <div className="lp-dev lp-dev-lap">
          <span>{copy.everywhere.laptop}</span>
          <MiniGrid showNames label={copy.everywhere.laptop} />
        </div>
        <div className="lp-dev lp-dev-ph">
          <span>{copy.everywhere.phone}</span>
          <MiniGrid label={copy.everywhere.phone} />
        </div>
      </div>
      <p>{copy.everywhere.syncNote}</p>
    </div>
  );
}

function MiniGrid({ showNames = false, label }: { showNames?: boolean; label: string }) {
  const copy = useLandingCopy();
  const text = useDemoText();
  const { days, todayKey, active } = useDemo();
  const { activeKey, onKeyDown, onFocusCapture } = useRovingGrid();
  const habits: DemoHabit[] = active.slice(0, 3);
  const shown = days.slice(-SYNC_DAYS);
  const tabStop = resolveTabStop(activeKey, habits, shown, todayKey);

  if (habits.length === 0) {
    return <p className="lp-mut" style={{ fontSize: 14 }}>{copy.demo.noActive}</p>;
  }

  return (
    <div role="group" aria-label={label} onKeyDown={onKeyDown} onFocusCapture={onFocusCapture}>
      {habits.map((habit, row) => (
        <div className="lp-mrow" key={habit.id} style={{ marginTop: row ? 8 : 0 }}>
          <span className="lp-dot" style={{ background: habit.color }} aria-hidden="true" />
          {showNames ? <span className="lp-nm">{text.name(habit)}</span> : null}
          <div className="lp-mcells">
            {shown.map((dateKey, index) => (
              <DemoCell
                key={dateKey}
                habit={habit}
                dateKey={dateKey}
                row={row}
                day={index}
                tabStop={tabStop}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function LanguagePanel() {
  const copy = useLandingCopy();
  const { locale } = useDemoText();
  const [picked, setPicked] = useState<Locale | null>(null);
  const code = picked ?? (locale as Locale);
  const [habits, today] = LANGUAGE_SAMPLES[code] ?? LANGUAGE_SAMPLES.en;
  const isRtl = LANGUAGES.find((language) => language.code === code)?.rtl === true;

  return (
    <div className="lp-panel">
      <div className="lp-ph">
        <h3 className="lp-h3">{copy.everywhere.langTitle}</h3>
      </div>
      <div className="lp-langmock" lang={code} dir={isRtl ? "rtl" : "ltr"} aria-live="polite">
        <div className="lp-langmock-t">
          <b>{habits}</b>
          <span className="lp-mut">{today} · 3/5</span>
        </div>
        <div className="lp-mini" aria-hidden="true">
          {[0, 1, 1, 0, 1, 1, 1].map((isOn, index) => (
            <i key={index} style={isOn ? { background: "#0284c7" } : undefined} />
          ))}
        </div>
        <div className="lp-mini" aria-hidden="true">
          {[1, 1, 1, 1, 0, 1, 0].map((isOn, index) => (
            <i key={index} style={isOn ? { background: "#7c3aed" } : undefined} />
          ))}
        </div>
      </div>
      <div className="lp-langs">
        {LANGUAGES.map((language) => (
          <button
            key={language.code}
            type="button"
            lang={language.code}
            aria-pressed={language.code === code}
            onClick={() => setPicked(language.code)}
          >
            {language.label}
          </button>
        ))}
      </div>
      <p>{copy.everywhere.langNote}</p>
    </div>
  );
}

const THEME_ROWS: { color: string; on: number[] }[] = [
  { color: "#0284c7", on: [1, 1, 0, 1, 1, 0, 1] },
  { color: "#e11d48", on: [1, 0, 1, 1, 1, 1, 0] },
];

function ThemePanel() {
  const copy = useLandingCopy();
  const themes = [
    { label: copy.everywhere.light, bg: "#ffffff", ink: "#0a1628", line: "#e4e6ee", empty: "#eceef4" },
    { label: copy.everywhere.dark, bg: "#0b1220", ink: "#e9edf6", line: "#222e47", empty: "#1a2440" },
  ];

  return (
    <div className="lp-panel">
      <div className="lp-ph">
        <h3 className="lp-h3">{copy.everywhere.themeTitle}</h3>
      </div>
      <div className="lp-themes" aria-hidden="true">
        {themes.map((theme) => (
          <div
            key={theme.label}
            className="lp-th"
            style={{ background: theme.bg, color: theme.ink, borderColor: theme.line }}
          >
            <span>{theme.label}</span>
            {THEME_ROWS.map((row) => (
              <div className="lp-mini" key={row.color}>
                {row.on.map((isOn, index) => (
                  <i key={index} style={{ background: isOn ? row.color : theme.empty }} />
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
      <p>{copy.everywhere.themeNote}</p>
    </div>
  );
}
