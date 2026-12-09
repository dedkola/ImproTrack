"use client";

import { Check } from "lucide-react";
import { useMemo, useRef, useState, type KeyboardEvent } from "react";
import { useTranslation } from "@/components/i18n-provider";
import type { Translations } from "@/lib/i18n";

/** Demo data for the landing hero. Nothing here is persisted. */
const DAY_COUNT = 14;
/** Below md only the last week is shown. */
const MOBILE_FIRST_DAY = 7;
const TODAY_INDEX = DAY_COUNT - 1;
// Monday 13 April 2026 → Sunday 26 April 2026, so weekday columns line up.
const FIRST_DAY_UTC = Date.UTC(2026, 3, 13);
const DAY_MS = 24 * 60 * 60 * 1000;

type DemoHabit = {
  id: string;
  nameKey: keyof Translations;
  color: string;
  /** One char per day, "1" = done. */
  pattern: string;
};

const DEMO_HABITS: DemoHabit[] = [
  { id: "steps", nameKey: "home_demo_habit_steps", color: "#4C8C62", pattern: "11001111101100" },
  { id: "vitamins", nameKey: "home_demo_habit_vitamins", color: "#C98A2B", pattern: "01111111111110" },
  { id: "gym", nameKey: "home_demo_habit_gym", color: "#3BA894", pattern: "00010101010100" },
  { id: "ride", nameKey: "home_demo_habit_ride", color: "#4F46E5", pattern: "01100001000000" },
];

const GRID_COLUMNS =
  "grid-cols-[minmax(0,112px)_repeat(7,minmax(0,1fr))] md:grid-cols-[200px_repeat(14,minmax(0,1fr))]";

function initialCells() {
  return DEMO_HABITS.map((habit) =>
    Array.from({ length: DAY_COUNT }, (_, day) => habit.pattern[day] === "1"),
  );
}

function percent(done: number, total: number) {
  return `${Math.round((done / total) * 100)}%`;
}

export function HomeHabitMatrix() {
  const { t, locale } = useTranslation();
  const [cells, setCells] = useState(initialCells);
  const [focus, setFocus] = useState({ row: 0, day: TODAY_INDEX });
  const cellRefs = useRef<(HTMLButtonElement | null)[][]>(
    DEMO_HABITS.map(() => []),
  );

  const days = useMemo(() => {
    const weekday = new Intl.DateTimeFormat(locale, { weekday: "narrow", timeZone: "UTC" });
    const dayNumber = new Intl.DateTimeFormat(locale, { day: "numeric", timeZone: "UTC" });
    const fullDate = new Intl.DateTimeFormat(locale, {
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    });
    return Array.from({ length: DAY_COUNT }, (_, index) => {
      const date = new Date(FIRST_DAY_UTC + index * DAY_MS);
      return {
        weekday: weekday.format(date),
        number: dayNumber.format(date),
        full: fullDate.format(date),
      };
    });
  }, [locale]);

  const doneTotal = cells.flat().filter(Boolean).length;

  function toggle(row: number, day: number) {
    setCells((current) =>
      current.map((rowCells, rowIndex) =>
        rowIndex === row
          ? rowCells.map((done, dayIndex) => (dayIndex === day ? !done : done))
          : rowCells,
      ),
    );
  }

  /** Returns false when the target cell is hidden (earlier week on mobile). */
  function moveFocus(row: number, day: number) {
    const target = cellRefs.current[row]?.[day];
    if (!target || target.offsetParent === null) return false;
    setFocus({ row, day });
    target.focus();
    return true;
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, row: number, day: number) {
    const isRtl = document.documentElement.dir === "rtl";
    const step = {
      ArrowRight: isRtl ? -1 : 1,
      ArrowLeft: isRtl ? 1 : -1,
    }[event.key];

    if (step !== undefined) {
      event.preventDefault();
      moveFocus(row, Math.min(DAY_COUNT - 1, Math.max(0, day + step)));
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const nextRow = row + (event.key === "ArrowDown" ? 1 : -1);
      if (nextRow >= 0 && nextRow < DEMO_HABITS.length) moveFocus(nextRow, day);
    } else if (event.key === "Home") {
      event.preventDefault();
      if (!moveFocus(row, 0)) moveFocus(row, MOBILE_FIRST_DAY);
    } else if (event.key === "End") {
      event.preventDefault();
      moveFocus(row, TODAY_INDEX);
    }
  }

  return (
    <div className="relative mx-auto mt-10 max-w-[1120px] text-start md:mt-16">
      <FloatingStat
        className="-start-9 -top-12"
        dotColor="#0EA5E9"
        value="82%"
        label={t("home_matrix_month_rate")}
      />
      <FloatingStat
        className="-end-7 -bottom-10"
        dotColor="#6D28D9"
        value={t("home_matrix_days", { count: "14" })}
        label={t("stats_live_streak")}
      />

      <div className="pub-card relative overflow-hidden p-4 shadow-(--pub-shadow-hero) sm:p-6 lg:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="pub-display text-[18px] font-semibold">{t("tracker_matrix")}</h2>
            <p className="mt-0.5 text-[13px] text-(--pub-subtle)">{t("home_matrix_hint")}</p>
          </div>
          <div className="flex gap-2 text-[13px] text-(--pub-muted)">
            <span className="rounded-full bg-(--pub-chip) px-3 py-1.5">
              {t("sidebar_habits")} <b className="text-(--pub-ink)">{DEMO_HABITS.length}</b>
            </span>
            <span className="rounded-full bg-(--pub-chip) px-3 py-1.5">
              {t("tracker_hit_rate")}{" "}
              <b className="text-(--pub-ink)">
                {percent(doneTotal, DEMO_HABITS.length * DAY_COUNT)}
              </b>
            </span>
          </div>
        </div>

        <div role="grid" aria-label={t("tracker_matrix")} className="mt-5">
          <div
            role="row"
            className={`grid ${GRID_COLUMNS} items-center gap-1.5 text-[12px] text-(--pub-subtle) sm:gap-2`}
          >
            <span role="columnheader" className="font-semibold">
              {t("tracker_habit")}
            </span>
            {days.map((day, index) => {
              const isToday = index === TODAY_INDEX;
              return (
                <span
                  key={day.full}
                  role="columnheader"
                  aria-label={day.full}
                  className={`${index < MOBILE_FIRST_DAY ? "max-md:hidden" : ""} rounded-[10px] py-1.5 text-center leading-tight ${
                    isToday
                      ? "bg-(--pub-accent-soft) font-bold text-(--pub-accent-text)"
                      : "font-medium"
                  }`}
                >
                  {day.number}
                  <br />
                  {day.weekday}
                </span>
              );
            })}
          </div>

          {DEMO_HABITS.map((habit, row) => {
            const name = t(habit.nameKey);
            const rowCells = cells[row];
            const rowDone = rowCells.filter(Boolean).length;

            return (
              <div
                key={habit.id}
                role="row"
                className={`mt-2.5 grid ${GRID_COLUMNS} items-center gap-1.5 border-t border-(--pub-line) pt-2.5 sm:gap-2`}
              >
                <div role="rowheader" className="flex min-w-0 items-center gap-2">
                  <span className="truncate text-[13px] font-semibold sm:text-[14px]">{name}</span>
                  <span
                    className="hidden flex-none rounded-full px-1.5 py-0.5 text-[11px] font-semibold sm:inline"
                    style={{
                      background: `color-mix(in srgb, ${habit.color} 16%, transparent)`,
                      color: `color-mix(in srgb, ${habit.color} 72%, var(--pub-ink))`,
                    }}
                  >
                    {percent(rowDone, DAY_COUNT)}
                  </span>
                </div>

                {rowCells.map((done, day) => {
                  const isToday = day === TODAY_INDEX;
                  const isFocusTarget = focus.row === row && focus.day === day;
                  return (
                    <div
                      key={day}
                      role="gridcell"
                      className={`${day < MOBILE_FIRST_DAY ? "max-md:hidden" : ""} flex justify-center`}
                    >
                      <button
                        ref={(element) => {
                          cellRefs.current[row][day] = element;
                        }}
                        type="button"
                        tabIndex={isFocusTarget ? 0 : -1}
                        aria-pressed={done}
                        aria-label={t("tracker_cell_aria", {
                          name,
                          status: done ? t("tracker_completed") : t("tracker_not_completed"),
                          date: days[day].full,
                        })}
                        onClick={() => {
                          setFocus({ row, day });
                          toggle(row, day);
                        }}
                        onKeyDown={(event) => handleKeyDown(event, row, day)}
                        className="pub-matrix-cell grid aspect-square w-full max-w-10 cursor-pointer place-items-center rounded-[10px] border-[1.5px]"
                        style={
                          done
                            ? { background: habit.color, borderColor: habit.color }
                            : {
                                background: "var(--pub-surface)",
                                borderColor: isToday ? "#C4B5FD" : "var(--pub-cell-off)",
                              }
                        }
                      >
                        <Check
                          className={`h-3.5 w-3.5 text-white ${done ? "opacity-100" : "opacity-0"}`}
                          strokeWidth={3}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function FloatingStat({
  className,
  dotColor,
  value,
  label,
}: {
  className: string;
  dotColor: string;
  value: string;
  label: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`absolute z-[2] hidden items-center gap-3 rounded-2xl bg-(--pub-surface) px-[18px] py-3.5 shadow-(--pub-shadow-float) xl:flex ${className}`}
    >
      <span className="h-2.5 w-2.5 rounded-full" style={{ background: dotColor }} />
      <span>
        <b className="pub-display block text-[22px] leading-none">{value}</b>
        <span className="text-[12px] font-medium text-(--pub-subtle)">{label}</span>
      </span>
    </div>
  );
}
