"use client";

import {
  Archive,
  BarChart2,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  GripVertical,
  Hand,
  LayoutGrid,
  PanelBottom,
  Settings,
} from "lucide-react";
import { Fragment, useEffect, useState, type DragEvent, type KeyboardEvent } from "react";
import { useLandingCopy } from "@/components/landing/landing-copy-provider";
import { useDemo } from "@/components/landing/landing-demo-provider";
import type { DemoHabitId } from "@/components/landing/landing-demo";
import {
  DemoCell,
  HabitName,
  Kpis,
  resolveTabStop,
  useDemoText,
  useRovingGrid,
  type CSSVars,
} from "@/components/landing/demo-ui";
import { addDays, endOfMonth, parseDateKey, toDateKey } from "@/lib/date";
import { fmt } from "@/lib/landing-copy";
import { completionRate, countCompleted } from "@/lib/stats";

/** Section 1: the month grid on desktop and the week view on a phone. */
export function GridMock() {
  const copy = useLandingCopy();
  const [view, setView] = useState<"month" | "week">("month");
  const [monthOffset, setMonthOffset] = useState(0);
  const { days, todayKey } = useDemo();
  const text = useDemoText();

  useEffect(() => {
    // Phones open on the view they would actually get.
    if (window.matchMedia("(max-width: 700px)").matches) setView("week");
  }, []);

  const today = parseDateKey(todayKey);
  const monthStart = new Date(today.getFullYear(), today.getMonth() - monthOffset, 1);
  const monthStartKey = toDateKey(monthStart);
  const canGoBack = monthStartKey > days[0];

  return (
    <div className="lp-win">
      <div className="lp-bar">
        <div className="lp-seg" role="group" aria-label={copy.grid.viewLabel}>
          <button type="button" aria-pressed={view === "month"} onClick={() => setView("month")}>
            {copy.grid.viewMonth}
          </button>
          <button type="button" aria-pressed={view === "week"} onClick={() => setView("week")}>
            {copy.grid.viewWeek}
          </button>
        </div>
        <span className="lp-sp" />
        {view === "month" ? (
          <div className="lp-mnav">
            <button
              type="button"
              className="lp-ib"
              aria-label={copy.grid.prevMonth}
              disabled={!canGoBack}
              onClick={() => setMonthOffset((offset) => offset + 1)}
            >
              <ChevronLeft size={18} className="rtl:rotate-180" aria-hidden="true" />
            </button>
            <b aria-live="polite">{text.monthYear(monthStartKey)}</b>
            <button
              type="button"
              className="lp-ib"
              aria-label={copy.grid.nextMonth}
              disabled={monthOffset === 0}
              onClick={() => setMonthOffset((offset) => Math.max(0, offset - 1))}
            >
              <ChevronRight size={18} className="rtl:rotate-180" aria-hidden="true" />
            </button>
            {monthOffset > 0 ? (
              <button type="button" className="lp-link" onClick={() => setMonthOffset(0)}>
                {copy.grid.latest}
              </button>
            ) : null}
          </div>
        ) : null}
      </div>

      {view === "month" ? <MonthView monthStart={monthStart} /> : <WeekView />}
    </div>
  );
}

function MonthView({ monthStart }: { monthStart: Date }) {
  const copy = useLandingCopy();
  const text = useDemoText();
  const { days, todayKey, active, records, reorder } = useDemo();
  const { activeKey, onKeyDown, onFocusCapture } = useRovingGrid();
  const [dragId, setDragId] = useState<DemoHabitId | null>(null);
  const [dropId, setDropId] = useState<DemoHabitId | null>(null);

  const monthDays = Array.from({ length: endOfMonth(monthStart).getDate() }, (_, index) =>
    toDateKey(addDays(monthStart, index)),
  );
  const range = { from: monthDays[0], to: monthDays[monthDays.length - 1] };
  const tabStop = resolveTabStop(activeKey, active, monthDays, todayKey);
  const rates = active.map((habit) =>
    completionRate(records, habit.id, range, todayKey, habit.timeSlots),
  );
  const total = active.reduce(
    (sum, habit) => sum + countCompleted(records, habit.id, range, todayKey, habit.timeSlots),
    0,
  );
  const averageRate = rates.length
    ? Math.round(rates.reduce((sum, rate) => sum + rate, 0) / rates.length)
    : 0;

  const moveBy = (event: KeyboardEvent<HTMLButtonElement>, habitId: DemoHabitId) => {
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    event.preventDefault();
    const index = active.findIndex((habit) => habit.id === habitId);
    const target = active[index + (event.key === "ArrowUp" ? -1 : 1)];
    if (!target) return;
    reorder(habitId, target.id);
    const button = event.currentTarget;
    requestAnimationFrame(() => button.focus());
  };

  const rowDragProps = (habitId: DemoHabitId) => ({
    onDragOver: (event: DragEvent<HTMLDivElement>) => {
      if (!dragId) return;
      event.preventDefault();
      setDropId(habitId);
    },
    onDrop: (event: DragEvent<HTMLDivElement>) => {
      if (!dragId) return;
      event.preventDefault();
      reorder(dragId, habitId);
      setDragId(null);
      setDropId(null);
    },
  });

  return (
    <>
      <Kpis
        items={[
          { label: copy.grid.kpiHabits, value: String(active.length) },
          { label: copy.grid.kpiRate, value: `${averageRate}%` },
          { label: copy.grid.kpiTotal, value: String(total) },
        ]}
      />
      <div className="lp-scroll">
        <div
          role="group"
          aria-label={text.monthYear(monthDays[0])}
          className="lp-mx lp-mx-month"
          style={{ "--n": monthDays.length } as CSSVars}
          onKeyDown={onKeyDown}
          onFocusCapture={onFocusCapture}
        >
          <div />
          {monthDays.map((dateKey) => (
            <div
              key={dateKey}
              aria-hidden="true"
              className={`lp-hd${dateKey === todayKey ? " is-today" : ""}`}
            >
              {text.weekdayNarrow(dateKey)}
              <b>{text.dayNumber(dateKey)}</b>
            </div>
          ))}
          <div className="lp-hd" aria-hidden="true">
            {copy.grid.colMonth}
          </div>

          {active.length === 0 ? <p className="lp-empty-row">{copy.demo.noActive}</p> : null}

          {active.map((habit, row) => (
            <Fragment key={habit.id}>
              <HabitName
                habit={habit}
                className={dropId === habit.id && dragId !== habit.id ? "is-drop" : ""}
                {...rowDragProps(habit.id)}
                before={
                  <button
                    type="button"
                    className="lp-grip"
                    draggable
                    aria-label={fmt(copy.grid.reorder, { name: text.name(habit) })}
                    onDragStart={(event) => {
                      setDragId(habit.id);
                      event.dataTransfer.effectAllowed = "move";
                      event.dataTransfer.setData("text/plain", habit.id);
                    }}
                    onDragEnd={() => {
                      setDragId(null);
                      setDropId(null);
                    }}
                    onKeyDown={(event) => moveBy(event, habit.id)}
                  >
                    <GripVertical size={18} aria-hidden="true" />
                  </button>
                }
              />
              {monthDays.map((dateKey, index) =>
                dateKey < days[0] ? (
                  <span key={dateKey} className="lp-cell is-lock" aria-hidden="true" />
                ) : (
                  <DemoCell
                    key={dateKey}
                    habit={habit}
                    dateKey={dateKey}
                    row={row}
                    day={index}
                    tabStop={tabStop}
                  />
                ),
              )}
              <div className="lp-pct">{rates[row]}%</div>
            </Fragment>
          ))}
        </div>
      </div>
    </>
  );
}

function WeekView() {
  const copy = useLandingCopy();
  const text = useDemoText();
  const { days, todayKey, active } = useDemo();
  const { activeKey, onKeyDown, onFocusCapture } = useRovingGrid();
  const [weekOffset, setWeekOffset] = useState(0);

  const end = days.length - 1 - weekOffset * 7;
  const week = days.slice(end - 6, end + 1);
  const tabStop = resolveTabStop(activeKey, active, week, todayKey);
  const tabs = [LayoutGrid, BarChart2, Archive, Settings];
  const pointIcons = [CalendarDays, Hand, PanelBottom];

  return (
    <div className="lp-phone-wrap">
      <div className="lp-phone">
        <div className="lp-ph-top" aria-hidden="true">
          <span>9:41</span>
          <span className="lp-ph-isl" />
          <span>100%</span>
        </div>
        <div className="lp-ph-h">
          <button
            type="button"
            className="lp-ib"
            aria-label={copy.grid.prevWeek}
            disabled={end - 13 < 0}
            onClick={() => setWeekOffset((offset) => offset + 1)}
          >
            <ChevronLeft size={18} className="rtl:rotate-180" aria-hidden="true" />
          </button>
          <b aria-live="polite">
            {text.dayShort(week[0])} – {text.dayShort(week[6])}
          </b>
          <button
            type="button"
            className="lp-ib"
            aria-label={copy.grid.nextWeek}
            disabled={weekOffset === 0}
            onClick={() => setWeekOffset((offset) => Math.max(0, offset - 1))}
          >
            <ChevronRight size={18} className="rtl:rotate-180" aria-hidden="true" />
          </button>
        </div>

        <div
          role="group"
          aria-label={copy.grid.viewWeek}
          className="lp-week"
          onKeyDown={onKeyDown}
          onFocusCapture={onFocusCapture}
        >
          <div className="lp-wk" aria-hidden="true">
            {week.map((dateKey) => (
              <div key={dateKey} className={`lp-hd${dateKey === todayKey ? " is-today" : ""}`}>
                {text.weekdayNarrow(dateKey)}
                <b>{text.dayNumber(dateKey)}</b>
              </div>
            ))}
          </div>
          {active.length === 0 ? <p className="lp-mut">{copy.demo.noActive}</p> : null}
          {active.map((habit, row) => (
            <div className="lp-wrow" key={habit.id}>
              <HabitName habit={habit} />
              <div className="lp-wk">
                {week.map((dateKey, index) => (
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

        <div className="lp-tabbar" aria-hidden="true">
          {copy.demo.tabs.map((label, index) => {
            const Icon = tabs[index] ?? LayoutGrid;
            return (
              <span key={label} className={index === 0 ? "is-on" : ""}>
                <Icon size={20} />
                {label}
              </span>
            );
          })}
        </div>
      </div>

      <div className="lp-side">
        <h3 className="lp-h3">{copy.grid.phoneTitle}</h3>
        <ul>
          {copy.grid.phonePoints.map((point, index) => {
            const Icon = pointIcons[index] ?? CalendarDays;
            return (
              <li key={point.b}>
                <Icon size={20} aria-hidden="true" />
                <span>
                  <b>{point.b}</b> {point.t}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
