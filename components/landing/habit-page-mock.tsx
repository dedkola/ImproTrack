"use client";

import { useState } from "react";
import { useLandingCopy } from "@/components/landing/landing-copy-provider";
import { useDemo } from "@/components/landing/landing-demo-provider";
import type { DemoHabitId } from "@/components/landing/landing-demo";
import {
  HBars,
  HabitBadge,
  Kpis,
  Rich,
  VBars,
  useDemoText,
  type CSSVars,
} from "@/components/landing/demo-ui";
import { addDays, parseDateKey, toDateKey } from "@/lib/date";
import { slugify } from "@/lib/habits";
import { fmt } from "@/lib/landing-copy";
import {
  completedSlotsInDay,
  completionRate,
  getBestStreak,
  getCurrentStreak,
  getMonthBuckets,
  getSlotBreakdown,
  getWeekdayPerformance,
  isDayFullyCompleted,
  totalCompletedAllTime,
} from "@/lib/stats";

const ROLLING_DAYS = 30;

/** Section 4: the habit detail page for whichever habit is picked. */
export function HabitPageMock() {
  const copy = useLandingCopy();
  const text = useDemoText();
  const { days, todayKey, active, records } = useDemo();
  const [selectedId, setSelectedId] = useState<DemoHabitId>("vitamins");
  const habit = active.find((entry) => entry.id === selectedId) ?? active[0];

  const picker = (
    <div className="lp-hp-pick" role="group" aria-label={copy.page.pickLabel}>
      {active.map((entry) => (
        <button
          key={entry.id}
          type="button"
          aria-pressed={entry.id === habit?.id}
          onClick={() => setSelectedId(entry.id)}
        >
          <span className="lp-dot" style={{ background: entry.color }} />
          {text.name(entry)}
        </button>
      ))}
    </div>
  );

  if (!habit) {
    return (
      <>
        {picker}
        <div className="lp-win">
          <p className="lp-empty-row">{copy.demo.noActive}</p>
        </div>
      </>
    );
  }

  const slots = habit.timeSlots;
  const isMulti = slots.length > 1;
  const today = parseDateKey(todayKey);
  const monthRange = {
    from: toDateKey(new Date(today.getFullYear(), today.getMonth(), 1)),
    to: todayKey,
  };
  const doneToday = completedSlotsInDay(records, habit.id, todayKey, slots);
  const isDoneToday = isDayFullyCompleted(records, habit.id, todayKey, slots);

  // Rolling 7-day completion over the last 30 days, as the app's line chart draws it.
  const recent = days.slice(-ROLLING_DAYS);
  const ratios = recent.map(
    (dateKey) => completedSlotsInDay(records, habit.id, dateKey, slots) / slots.length,
  );
  const rolling = ratios.map((_, index) => {
    const window = ratios.slice(Math.max(0, index - 6), index + 1);
    return window.reduce((sum, value) => sum + value, 0) / window.length;
  });
  const points = rolling.map((value, index) => ({
    x: (index / (rolling.length - 1)) * 100,
    y: 100 - value * 100,
  }));
  const line = points.map((point, index) => `${index ? "L" : "M"}${point.x.toFixed(2)} ${point.y.toFixed(2)}`).join(" ");
  const area = `${line} L100 100 L0 100 Z`;

  const months = getMonthBuckets(records, habit.id, slots).map(([month, count]) => ({
    label: text.monthShort(`${month}-01`),
    value: count,
  }));
  const weekdays = getWeekdayPerformance(records, habit.id, habit.createdAt, todayKey, slots);
  const monday = addDays(today, -((today.getDay() + 6) % 7));
  const weekdayBars = Array.from({ length: 7 }, (_, index) => {
    const dateKey = toDateKey(addDays(monday, index));
    return {
      label: text.weekdayShort(dateKey),
      value: weekdays[parseDateKey(dateKey).getDay()].rate,
    };
  });
  const slotRows = isMulti
    ? getSlotBreakdown(records, habit.id, habit.createdAt, todayKey, slots).map((entry, index) => ({
        key: entry.slot,
        label: text.slot(index),
        value: entry.rate,
        color: habit.color,
      }))
    : [];
  const weakest = slotRows.reduce<(typeof slotRows)[number] | null>(
    (lowest, entry) => (!lowest || entry.value < lowest.value ? entry : lowest),
    null,
  );

  return (
    <>
      {picker}
      <div className="lp-win">
        <div className="lp-bar">
          <span className="lp-url">
            improtrack.com/dashboard/habits/{slugify(text.name(habit))}
          </span>
        </div>
        <div className="lp-hpb">
          <div className="lp-hp-h">
            <HabitBadge habit={habit} size="lg" />
            <div>
              <h3 className="lp-h3" style={{ fontSize: 24 }}>
                {text.name(habit)}
              </h3>
              <p className="lp-mut">{text.desc(habit)}</p>
            </div>
            <span className="lp-sp" />
            <span className={`lp-st${isDoneToday ? " is-ok" : ""}`}>
              {isDoneToday ? copy.page.doneToday : copy.page.notDoneToday}
            </span>
            {isMulti ? (
              <span className="lp-pill">
                {fmt(copy.page.slotsToday, { done: doneToday, total: slots.length })}
              </span>
            ) : null}
          </div>

          <Kpis
            boxed
            items={[
              {
                label: copy.page.thisMonth,
                value: `${completionRate(records, habit.id, monthRange, todayKey, slots)}%`,
              },
              {
                label: copy.page.allTime,
                value: String(totalCompletedAllTime(records, habit.id, slots)),
              },
              {
                label: copy.page.currentStreak,
                value: fmt(copy.page.days, {
                  n: getCurrentStreak(records, habit.id, todayKey, slots),
                }),
              },
              {
                label: copy.page.bestStreak,
                value: fmt(copy.page.days, { n: getBestStreak(records, habit.id, slots) }),
              },
            ]}
          />

          <div className="lp-two">
            <div className="lp-panel">
              <div className="lp-ph">
                <h4 className="lp-h4">{copy.page.rolling}</h4>
                <span>{copy.page.rollingTag}</span>
              </div>
              <div className="lp-fig" style={{ "--c": habit.color } as CSSVars}>
                <div className="lp-fig-grid" aria-hidden="true">
                  {[100, 50, 0].map((value) => (
                    <span key={value} style={{ top: `${100 - value}%` }}>
                      <em>{value}%</em>
                    </span>
                  ))}
                </div>
                <div className="lp-fig-plot">
                  <svg
                    className="lp-line-svg"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    role="img"
                    aria-label={`${copy.page.rolling}: ${Math.round((rolling.at(-1) ?? 0) * 100)}%`}
                  >
                    <path className="lp-area" d={area} />
                    <path d={line} />
                  </svg>
                </div>
                <div className="lp-fig-x" aria-hidden="true">
                  <span>{text.dayShort(recent[0])}</span>
                  <span>{text.dayShort(recent[recent.length - 1])}</span>
                </div>
              </div>
            </div>

            <div className="lp-panel">
              <div className="lp-ph">
                <h4 className="lp-h4">{copy.page.months}</h4>
                <span>{copy.page.monthsTag}</span>
              </div>
              <VBars
                items={months}
                color={habit.color}
                suffix=""
                max={Math.max(1, ...months.map((month) => month.value))}
              />
            </div>

            <div className="lp-panel">
              <div className="lp-ph">
                <h4 className="lp-h4">{copy.page.weekdays}</h4>
              </div>
              <VBars items={weekdayBars} color={habit.color} />
            </div>

            <div className="lp-panel">
              <div className="lp-ph">
                <h4 className="lp-h4">{copy.page.slots}</h4>
              </div>
              {isMulti ? (
                <>
                  <HBars items={slotRows} />
                  {weakest ? (
                    <p className="lp-callout">
                      <Rich text={fmt(copy.page.weakestSlot, { slot: weakest.label })} />
                    </p>
                  ) : null}
                </>
              ) : (
                <p className="lp-mut" style={{ fontSize: 14 }}>
                  {copy.page.oneSlot}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
