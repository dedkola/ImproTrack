"use client";

import { useId, useState } from "react";
import { useLandingCopy } from "@/components/landing/landing-copy-provider";
import { useDemo } from "@/components/landing/landing-demo-provider";
import { HBars, Kpis, Rich, VBars, useDemoText, type CSSVars } from "@/components/landing/demo-ui";
import { addDays, clampDateKey, eachDay, parseDateKey, toDateKey } from "@/lib/date";
import { fmt } from "@/lib/landing-copy";
import {
  completedSlotsInDay,
  completionRate,
  countCompleted,
  getCurrentStreak,
} from "@/lib/stats";

type Preset = "month" | "7" | "30" | "90" | "custom";

function average(values: number[]) {
  return values.length
    ? Math.round(values.reduce((sum, value) => sum + value, 0) / values.length)
    : 0;
}

/** Section 5: the statistics page with working range filters. */
export function StatsMock() {
  const copy = useLandingCopy();
  const text = useDemoText();
  const inputId = useId();
  const { days, todayKey, active, records } = useDemo();
  const [preset, setPreset] = useState<Preset>("30");
  const [customFrom, setCustomFrom] = useState(days[days.length - 30]);
  const [customTo, setCustomTo] = useState(todayKey);

  const firstKey = days[0];
  const today = parseDateKey(todayKey);
  const range = (() => {
    if (preset === "month") {
      return { from: toDateKey(new Date(today.getFullYear(), today.getMonth(), 1)), to: todayKey };
    }
    if (preset === "custom") {
      const from = clampDateKey(customFrom || firstKey, firstKey, todayKey);
      const to = clampDateKey(customTo || todayKey, firstKey, todayKey);
      return from <= to ? { from, to } : { from: to, to: from };
    }
    return { from: toDateKey(addDays(today, -(Number(preset) - 1))), to: todayKey };
  })();

  const rangeDays = eachDay(range);
  const totalSlots = active.reduce((sum, habit) => sum + habit.timeSlots.length, 0);
  const trend = rangeDays.map((dateKey) => {
    const completed = active.reduce(
      (sum, habit) => sum + completedSlotsInDay(records, habit.id, dateKey, habit.timeSlots),
      0,
    );
    return {
      dateKey,
      completed,
      rate: totalSlots ? Math.round((completed / totalSlots) * 100) : 0,
    };
  });
  const peak = trend.reduce((best, day) => (day.rate > best.rate ? day : best), trend[0]);

  const snapshots = active
    .map((habit) => ({
      habit,
      rate: completionRate(records, habit.id, range, todayKey, habit.timeSlots),
      completed: countCompleted(records, habit.id, range, todayKey, habit.timeSlots),
      streak: getCurrentStreak(records, habit.id, todayKey, habit.timeSlots),
    }))
    .sort(
      (left, right) =>
        right.rate - left.rate || right.completed - left.completed || right.streak - left.streak,
    );
  const strongest = snapshots[0];

  // Weekday rhythm: share of all check-in slots done, per weekday (as in the app).
  const weekdayTotals = Array.from({ length: 7 }, () => ({ completed: 0, total: 0 }));
  trend.forEach((day) => {
    const bucket = weekdayTotals[parseDateKey(day.dateKey).getDay()];
    bucket.completed += day.completed;
    bucket.total += totalSlots;
  });
  const monday = addDays(today, -((today.getDay() + 6) % 7));
  const weekdays = Array.from({ length: 7 }, (_, index) => {
    const dateKey = toDateKey(addDays(monday, index));
    const bucket = weekdayTotals[parseDateKey(dateKey).getDay()];
    return {
      dateKey,
      label: text.weekdayShort(dateKey),
      value: bucket.total ? Math.round((bucket.completed / bucket.total) * 100) : 0,
      hasData: bucket.total > 0,
    };
  });
  const withData = weekdays.filter((day) => day.hasData);
  const weakest =
    withData.length > 1
      ? withData.reduce((lowest, day) => (day.value < lowest.value ? day : lowest))
      : null;

  const presets: { value: Preset; label: string }[] = [
    { value: "month", label: copy.stats.ranges.month },
    { value: "7", label: copy.stats.ranges.d7 },
    { value: "30", label: copy.stats.ranges.d30 },
    { value: "90", label: copy.stats.ranges.d90 },
    { value: "custom", label: copy.stats.ranges.custom },
  ];

  return (
    <div className="lp-win">
      <div className="lp-bar">
        <div className="lp-seg" role="group" aria-label={copy.stats.rangeLabel}>
          {presets.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={preset === option.value}
              onClick={() => setPreset(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <span className="lp-sp" />
        {preset === "custom" ? (
          <div className="lp-cust">
            <label htmlFor={`${inputId}-from`}>
              {copy.stats.from}
              <input
                id={`${inputId}-from`}
                type="date"
                className="lp-input lp-input-sm"
                min={firstKey}
                max={todayKey}
                value={customFrom}
                onChange={(event) => setCustomFrom(event.target.value)}
              />
            </label>
            <label htmlFor={`${inputId}-to`}>
              {copy.stats.to}
              <input
                id={`${inputId}-to`}
                type="date"
                className="lp-input lp-input-sm"
                min={firstKey}
                max={todayKey}
                value={customTo}
                onChange={(event) => setCustomTo(event.target.value)}
              />
            </label>
          </div>
        ) : null}
      </div>

      <div className="lp-stb">
        <Kpis
          boxed
          items={[
            { label: copy.stats.kpiHabits, value: String(active.length) },
            { label: copy.stats.kpiRate, value: `${average(snapshots.map((entry) => entry.rate))}%` },
            {
              label: copy.stats.kpiDays,
              value: fmt(copy.stats.kpiDaysValue, {
                done: snapshots.reduce((sum, entry) => sum + entry.completed, 0),
                total: active.length * rangeDays.length,
              }),
            },
            {
              label: copy.stats.kpiStreak,
              value: fmt(copy.page.days, {
                n: snapshots.reduce((best, entry) => Math.max(best, entry.streak), 0),
              }),
            },
          ]}
        />

        <div className="lp-s-main">
          <div className="lp-panel">
            <div className="lp-ph">
              <h4 className="lp-h4">{copy.stats.daily}</h4>
              {peak ? (
                <span>
                  {fmt(copy.stats.dailyMeta, {
                    peak: peak.rate,
                    avg: average(trend.map((day) => day.rate)),
                    date: text.dayShort(peak.dateKey),
                  })}
                </span>
              ) : null}
            </div>
            <div className="lp-fig">
              <div className="lp-fig-grid" aria-hidden="true">
                {[100, 50, 0].map((value) => (
                  <span key={value} style={{ top: `${100 - value}%` }}>
                    <em>{value}%</em>
                  </span>
                ))}
              </div>
              <div
                className="lp-fig-plot"
                role="img"
                aria-label={fmt(copy.stats.chartLabel, {
                  from: text.dayLong(range.from),
                  to: text.dayLong(range.to),
                })}
                style={{ "--gap": trend.length > 40 ? "1px" : "4px" } as CSSVars}
              >
                {trend.map((day) => (
                  <i
                    key={day.dateKey}
                    className={peak && day.dateKey === peak.dateKey ? "is-peak" : ""}
                    style={{ height: `${Math.max(day.rate, 1.5)}%` }}
                  />
                ))}
              </div>
              <div className="lp-fig-x" aria-hidden="true">
                <span>{text.dayShort(range.from)}</span>
                <span>{text.dayShort(range.to)}</span>
              </div>
            </div>
          </div>

          <div className="lp-panel">
            <h4 className="lp-h4" style={{ marginBottom: 14 }}>
              {copy.stats.leaderboard}
            </h4>
            <HBars
              items={snapshots.map((entry) => ({
                key: entry.habit.id,
                label: text.name(entry.habit),
                value: entry.rate,
                color: entry.habit.color,
              }))}
            />
            {strongest ? (
              <p className="lp-callout">
                <Rich
                  text={fmt(copy.stats.strongest, {
                    name: text.name(strongest.habit),
                    rate: strongest.rate,
                  })}
                />
              </p>
            ) : null}
          </div>
        </div>

        <div className="lp-panel">
          <div className="lp-ph">
            <h4 className="lp-h4">{copy.stats.weekday}</h4>
            {weakest ? (
              <span>
                {fmt(copy.stats.weakest, {
                  day: text.weekdayLong(weakest.dateKey),
                  rate: weakest.value,
                })}
              </span>
            ) : null}
          </div>
          <VBars items={weekdays.map(({ label, value }) => ({ label, value }))} />
        </div>
      </div>
    </div>
  );
}
