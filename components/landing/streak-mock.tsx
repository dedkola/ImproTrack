"use client";

import { useLandingCopy } from "@/components/landing/landing-copy-provider";
import { useDemo } from "@/components/landing/landing-demo-provider";
import { HabitBadge, useDemoText } from "@/components/landing/demo-ui";
import { addDays, parseDateKey, toDateKey } from "@/lib/date";
import { fmt } from "@/lib/landing-copy";
import { getBestStreak, getCurrentStreak, isDayFullyCompleted } from "@/lib/stats";

const CALENDAR_DAYS = 35;

/** Section 3: five weeks of one habit, with the current and best runs marked. */
export function StreakMock() {
  const copy = useLandingCopy();
  const text = useDemoText();
  const { days, todayKey, habits, active, records, toggle } = useDemo();
  const habit = habits.find((entry) => entry.id === "read" && !entry.archived) ?? active[0];

  if (!habit) {
    return (
      <div className="lp-win">
        <p className="lp-empty-row">{copy.demo.noActive}</p>
      </div>
    );
  }

  const slot = habit.timeSlots[0] ?? "default";
  const shown = days.slice(-CALENDAR_DAYS);
  const last = shown.length - 1;
  const done = shown.map((dateKey) =>
    isDayFullyCompleted(records, habit.id, dateKey, habit.timeSlots),
  );
  const current = getCurrentStreak(records, habit.id, todayKey, habit.timeSlots);
  const best = Math.max(getBestStreak(records, habit.id, habit.timeSlots), current);

  // The current run inside the window: it ends today, or yesterday while today is open.
  const currentEnd = done[last] ? last : last - 1;
  const currentStart = current > 0 ? Math.max(0, currentEnd - current + 1) : -1;
  const inCurrent = (index: number) =>
    current > 0 && index >= currentStart && index <= currentEnd;

  // The longest other run in view is marked as the best run when it is one.
  let bestStart = -1;
  let bestLength = 0;
  for (let index = 0, run = 0; index <= last; index += 1) {
    run = done[index] && !inCurrent(index) ? run + 1 : 0;
    if (run > bestLength) {
      bestLength = run;
      bestStart = index - run + 1;
    }
  }
  const showBest = bestLength > 0 && bestLength === best && bestLength > current;
  const inBest = (index: number) =>
    showBest && index >= bestStart && index < bestStart + bestLength;

  const firstDate = parseDateKey(shown[0]);
  const offset = (firstDate.getDay() + 6) % 7;
  const monday = addDays(firstDate, -offset);
  const weekdayHeaders = Array.from({ length: 7 }, (_, index) =>
    text.weekdayShort(toDateKey(addDays(monday, index))),
  );

  const message = done[last]
    ? copy.streaks.msgDone
    : done[last - 1]
      ? copy.streaks.msgOpen
      : copy.streaks.msgMissed;

  return (
    <div className="lp-win">
      <div className="lp-bar">
        <HabitBadge habit={habit} size="sm" />
        <span>{fmt(copy.streaks.barTitle, { name: text.name(habit) })}</span>
        <span className="lp-sp" />
        <button
          type="button"
          className="lp-btn lp-btn-p lp-btn-sm"
          onClick={() => toggle(habit.id, todayKey, slot)}
        >
          {done[last] ? copy.streaks.undo : copy.streaks.checkIn}
        </button>
      </div>
      <div className="lp-stgrid">
        <div className="lp-cal">
          {weekdayHeaders.map((label, index) => (
            <span key={index} className="lp-hd" aria-hidden="true">
              {label}
            </span>
          ))}
          {Array.from({ length: offset }, (_, index) => (
            <span key={`pad-${index}`} aria-hidden="true" />
          ))}
          {shown.map((dateKey, index) => {
            const isToday = index === last;
            const classes = [
              "lp-cd",
              done[index] ? "is-on" : "",
              inCurrent(index) ? "is-run" : "",
              inBest(index) ? "is-best" : "",
              isToday && !done[index] ? "is-open" : "",
            ]
              .filter(Boolean)
              .join(" ");
            return (
              <button
                key={dateKey}
                type="button"
                className={classes}
                aria-pressed={done[index]}
                aria-label={
                  text.dayLong(dateKey) + (isToday ? `, ${copy.demo.todaySuffix}` : "")
                }
                onClick={() => toggle(habit.id, dateKey, slot)}
              >
                {text.dayNumber(dateKey)}
              </button>
            );
          })}
        </div>

        <div className="lp-stnums">
          <div>
            <b>{current}</b>
            <span>{copy.streaks.current}</span>
          </div>
          <div>
            <b>{best}</b>
            <span>{copy.streaks.best}</span>
          </div>
          <p aria-live="polite">
            {message}
            {current > 0 && current >= best ? ` ${copy.streaks.msgBest}` : ""}
          </p>
          <div className="lp-legend" aria-hidden="true">
            <span>
              <i style={{ background: "var(--pub-accent)" }} />
              {copy.streaks.legendCurrent}
            </span>
            <span>
              <i
                style={{
                  background: "var(--lp-hi)",
                  boxShadow:
                    "inset 0 0 0 2px color-mix(in srgb, var(--pub-accent) 55%, transparent)",
                }}
              />
              {copy.streaks.legendBest}
            </span>
            <span>
              <i
                style={{
                  background: "color-mix(in srgb, var(--pub-accent) 26%, var(--pub-surface))",
                }}
              />
              {copy.streaks.legendOther}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
