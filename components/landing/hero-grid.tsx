"use client";

import { Fragment, useEffect, useState } from "react";
import { useLandingCopy } from "@/components/landing/landing-copy-provider";
import { useDemo } from "@/components/landing/landing-demo-provider";
import {
  DemoCell,
  HabitName,
  resolveTabStop,
  useDemoText,
  useRovingGrid,
  type CSSVars,
} from "@/components/landing/demo-ui";
import { fmt } from "@/lib/landing-copy";
import { completionRate, isDayFullyCompleted } from "@/lib/stats";

const HERO_DAYS = 14;
/** On phones only the last week shows. */
const PHONE_DAYS = 7;

/** The live 14-day grid in the hero window. */
export function HeroGrid() {
  const copy = useLandingCopy();
  const text = useDemoText();
  const { days, todayKey, active, records } = useDemo();
  const { activeKey, onKeyDown, onFocusCapture } = useRovingGrid();
  const [isBooting, setIsBooting] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsBooting(false), 1800);
    return () => window.clearTimeout(timer);
  }, []);

  const shown = days.slice(-HERO_DAYS);
  const range = { from: shown[0], to: todayKey };
  const tabStop = resolveTabStop(activeKey, active, shown, todayKey);
  const rates = active.map((habit) =>
    completionRate(records, habit.id, range, todayKey, habit.timeSlots),
  );
  const doneToday = active.filter((habit) =>
    isDayFullyCompleted(records, habit.id, todayKey, habit.timeSlots),
  ).length;
  const averageRate = rates.length
    ? Math.round(rates.reduce((sum, rate) => sum + rate, 0) / rates.length)
    : 0;
  const oldClass = (index: number) => (index < HERO_DAYS - PHONE_DAYS ? "is-old" : "");

  return (
    <div className="lp-win">
      <div className="lp-bar">
        <span className="lp-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="lp-url">improtrack.com/dashboard</span>
        <span className="lp-sp" />
        <span className="lp-pill">
          {copy.hero.today}{" "}
          <b>{fmt(copy.hero.todayValue, { done: doneToday, total: active.length })}</b>
        </span>
        <span className="lp-pill">
          {copy.hero.rate} <b>{averageRate}%</b>
        </span>
      </div>

      <div
        role="group"
        aria-label={copy.hero.gridLabel}
        className={`lp-mx lp-mx-cut${isBooting ? " lp-boot" : ""}`}
        style={{ "--n": HERO_DAYS } as CSSVars}
        onKeyDown={onKeyDown}
        onFocusCapture={onFocusCapture}
      >
        <div className="lp-corner" />
        {shown.map((dateKey, index) => (
          <div
            key={dateKey}
            aria-hidden="true"
            className={`lp-hd${dateKey === todayKey ? " is-today" : ""} ${oldClass(index)}`}
          >
            {text.weekdayShort(dateKey)}
            <b>{text.dayNumber(dateKey)}</b>
          </div>
        ))}
        <div className="lp-hd" aria-hidden="true">
          {copy.hero.colRate}
        </div>

        {active.length === 0 ? <p className="lp-empty-row">{copy.demo.noActive}</p> : null}

        {active.map((habit, row) => (
          <Fragment key={habit.id}>
            <HabitName habit={habit} />
            {shown.map((dateKey, index) => (
              <DemoCell
                key={dateKey}
                habit={habit}
                dateKey={dateKey}
                row={row}
                day={index}
                tabStop={tabStop}
                order={index}
                className={oldClass(index)}
              />
            ))}
            <div className="lp-pct">{rates[row]}%</div>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
