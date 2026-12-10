"use client";

import { Flame } from "lucide-react";
import {
  Fragment,
  useCallback,
  useMemo,
  useState,
  type CSSProperties,
  type FocusEvent,
  type KeyboardEvent,
} from "react";
import { HabitIcon } from "@/components/habit-icon";
import { useLandingCopy, useLandingLocale } from "@/components/landing/landing-copy-provider";
import { useDemo } from "@/components/landing/landing-demo-provider";
import { cellKey, isSlotOn, type DemoHabit } from "@/components/landing/landing-demo";
import { getDateFormatter, parseDateKey } from "@/lib/date";
import { fmt } from "@/lib/landing-copy";
import { getCurrentStreak } from "@/lib/stats";

/** Renders **bold** segments of a copy string. */
export function Rich({ text }: { text: string }) {
  const parts = text.split("**");
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? <b key={index}>{part}</b> : <Fragment key={index}>{part}</Fragment>,
      )}
    </>
  );
}

export type CSSVars = CSSProperties & Record<`--${string}`, string | number>;

/** Localized names, slot labels and date labels for the demo data. */
export function useDemoText() {
  const copy = useLandingCopy();
  const locale = useLandingLocale();

  return useMemo(() => {
    const format = (options: Intl.DateTimeFormatOptions) => {
      const formatter = getDateFormatter(locale, options);
      return (dateKey: string) => formatter.format(parseDateKey(dateKey));
    };

    return {
      locale,
      name: (habit: DemoHabit) => copy.demo.habits[habit.id].name,
      desc: (habit: DemoHabit) => copy.demo.habits[habit.id].desc,
      slot: (index: number) =>
        copy.demo.slots[index] ?? fmt(copy.demo.slotFallback, { n: index + 1 }),
      dayLong: format({ month: "long", day: "numeric" }),
      dayShort: format({ month: "short", day: "numeric" }),
      dayNumber: format({ day: "numeric" }),
      weekdayNarrow: format({ weekday: "narrow" }),
      weekdayShort: format({ weekday: "short" }),
      weekdayLong: format({ weekday: "long" }),
      monthYear: format({ month: "long", year: "numeric" }),
      monthShort: format({ month: "short" }),
    };
  }, [copy, locale]);
}

export function HabitBadge({
  habit,
  size = "md",
}: {
  habit: Pick<DemoHabit, "icon" | "color">;
  size?: "sm" | "md" | "lg";
}) {
  const iconSize = size === "lg" ? 26 : size === "sm" ? 14 : 16;
  return (
    <span
      className={`lp-ic${size === "sm" ? " lp-ic-sm" : size === "lg" ? " lp-ic-lg" : ""}`}
      style={{ background: habit.color }}
      aria-hidden="true"
    >
      <HabitIcon name={habit.icon} size={iconSize} strokeWidth={2} />
    </span>
  );
}

export function StreakBadge({ count }: { count: number }) {
  if (count < 2) return null;
  return (
    <span className="lp-stk">
      <Flame size={12} strokeWidth={2.4} aria-hidden="true" />
      {count}
    </span>
  );
}

/** Icon, name and streak badge at the start of a grid row. */
export function HabitName({
  habit,
  before,
  className = "",
  ...rest
}: {
  habit: DemoHabit;
  before?: React.ReactNode;
  className?: string;
} & React.HTMLAttributes<HTMLDivElement>) {
  const { records, todayKey } = useDemo();
  const text = useDemoText();
  const streak = getCurrentStreak(records, habit.id, todayKey, habit.timeSlots);
  return (
    <div className={`lp-hname ${className}`} {...rest}>
      {before}
      <HabitBadge habit={habit} />
      <span className="lp-nm">{text.name(habit)}</span>
      <StreakBadge count={streak} />
    </div>
  );
}

export function Kpis({
  items,
  boxed = false,
}: {
  items: { label: string; value: string }[];
  boxed?: boolean;
}) {
  return (
    <div className={`lp-kpis${boxed ? " lp-kpis-boxed" : ""}`}>
      {items.map((item) => (
        <div key={item.label}>
          <span>{item.label}</span>
          <b>{item.value}</b>
        </div>
      ))}
    </div>
  );
}

export function VBars({
  items,
  color,
  suffix = "%",
  max = 100,
}: {
  items: { label: string; value: number }[];
  color?: string;
  suffix?: string;
  max?: number;
}) {
  const scale = max > 0 ? max : 1;
  return (
    <div className="lp-vbars">
      {items.map((item) => (
        <div className="lp-vb" key={item.label}>
          <b>
            {item.value}
            {suffix}
          </b>
          <i
            style={{
              height: `${(item.value / scale) * 72}%`,
              ...(color ? ({ "--c": color } as CSSVars) : null),
            }}
          />
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );
}

export function HBars({
  items,
}: {
  items: { key: string; label: string; value: number; color?: string }[];
}) {
  return (
    <div className="lp-hbs">
      {items.map((item) => (
        <div className="lp-hb" key={item.key}>
          <span>{item.label}</span>
          <div className="lp-tr">
            <i
              style={{
                width: `${item.value}%`,
                ...(item.color ? ({ "--c": item.color } as CSSVars) : null),
              }}
            />
          </div>
          <b>{item.value}%</b>
        </div>
      ))}
    </div>
  );
}

/**
 * Roving tabindex for a grid of check-in buttons: one Tab stop, arrows move
 * between squares (flipped in RTL), Home and End jump within the row.
 * Buttons carry data-key, data-row, data-col and data-day.
 */
export function useRovingGrid() {
  const [activeKey, setActiveKey] = useState<string | null>(null);

  const onFocusCapture = useCallback((event: FocusEvent<HTMLElement>) => {
    const key = (event.target as HTMLElement).dataset?.key;
    if (key) setActiveKey(key);
  }, []);

  const onKeyDown = useCallback((event: KeyboardEvent<HTMLElement>) => {
    const current = event.target as HTMLElement;
    if (!current.dataset?.key) return;

    const visible = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>("button[data-key]"),
    ).filter((button) => button.offsetParent !== null);
    const row = Number(current.dataset.row);
    const col = Number(current.dataset.col);
    const day = Number(current.dataset.day);
    const inRow = (target: number) =>
      visible
        .filter((button) => Number(button.dataset.row) === target)
        .sort((a, b) => Number(a.dataset.col) - Number(b.dataset.col));

    // Read from the grid, not <html>: a page can pin its own direction.
    const isRtl = getComputedStyle(event.currentTarget).direction === "rtl";
    let target: HTMLButtonElement | undefined;

    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      const forward = (event.key === "ArrowRight") !== isRtl;
      const buttons = inRow(row);
      const index = buttons.findIndex((button) => Number(button.dataset.col) === col);
      target = buttons[index + (forward ? 1 : -1)];
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      const buttons = inRow(row + (event.key === "ArrowDown" ? 1 : -1));
      target =
        buttons.find((button) => Number(button.dataset.day) === day) ??
        buttons.reduce<HTMLButtonElement | undefined>((best, button) => {
          if (!best) return button;
          return Math.abs(Number(button.dataset.day) - day) <
            Math.abs(Number(best.dataset.day) - day)
            ? button
            : best;
        }, undefined);
    } else if (event.key === "Home" || event.key === "End") {
      const buttons = inRow(row);
      target = event.key === "Home" ? buttons[0] : buttons[buttons.length - 1];
    } else {
      return;
    }

    event.preventDefault();
    if (target) {
      setActiveKey(target.dataset.key ?? null);
      target.focus();
    }
  }, []);

  return { activeKey, onKeyDown, onFocusCapture };
}

type DemoCellProps = {
  habit: DemoHabit;
  dateKey: string;
  /** Row index within the grid, for keyboard navigation. */
  row: number;
  /** Day index within the grid, for keyboard navigation. */
  day: number;
  tabStop: string;
  /** Delay step for the hero's fill-in animation. */
  order?: number;
  className?: string;
};

/** One square of the grid: a button, or one button per slot. */
export function DemoCell({ habit, dateKey, row, day, tabStop, order, className = "" }: DemoCellProps) {
  const { records, todayKey, pulse, toggle } = useDemo();
  const copy = useLandingCopy();
  const text = useDemoText();

  if (dateKey > todayKey) {
    return <span className={`lp-cell is-lock ${className}`} aria-hidden="true" />;
  }

  const name = text.name(habit);
  const dateLabel =
    text.dayLong(dateKey) + (dateKey === todayKey ? `, ${copy.demo.todaySuffix}` : "");
  const isToday = dateKey === todayKey;
  const style: CSSVars = { "--c": habit.color, "--k": order ?? 0 };
  const popClass = (key: string) =>
    pulse?.key === key ? ` is-pop-${pulse.count % 2}` : "";

  if (habit.timeSlots.length <= 1) {
    const slot = habit.timeSlots[0] ?? "default";
    const key = cellKey(habit.id, dateKey, slot);
    const isOn = isSlotOn(records, habit.id, dateKey, slot);
    return (
      <button
        type="button"
        data-key={key}
        data-row={row}
        data-col={day * 10}
        data-day={day}
        tabIndex={key === tabStop ? 0 : -1}
        aria-pressed={isOn}
        aria-label={fmt(copy.demo.cellAria, { name, date: dateLabel })}
        onClick={() => toggle(habit.id, dateKey, slot)}
        className={`lp-cell${isOn ? " is-on" : ""}${isToday ? " is-today" : ""}${popClass(key)} ${className}`}
        style={style}
      />
    );
  }

  return (
    <div
      className={`lp-cell lp-cell-m${isToday ? " is-today" : ""} ${className}`}
      style={style}
    >
      {habit.timeSlots.map((slot, slotIndex) => {
        const key = cellKey(habit.id, dateKey, slot);
        const isOn = isSlotOn(records, habit.id, dateKey, slot);
        return (
          <button
            key={slot}
            type="button"
            data-key={key}
            data-row={row}
            data-col={day * 10 + slotIndex}
            data-day={day}
            tabIndex={key === tabStop ? 0 : -1}
            aria-pressed={isOn}
            aria-label={fmt(copy.demo.cellSlotAria, {
              name,
              slot: text.slot(slotIndex),
              date: dateLabel,
            })}
            onClick={() => toggle(habit.id, dateKey, slot)}
            className={`lp-sl${isOn ? " is-on" : ""}${popClass(key)}`}
          />
        );
      })}
    </div>
  );
}

/** The key that holds the Tab stop: the active one if it is still shown. */
export function resolveTabStop(
  activeKey: string | null,
  habits: DemoHabit[],
  dateKeys: string[],
  todayKey: string,
) {
  if (activeKey) {
    const [habitId, dateKey, slot] = activeKey.split("|");
    const habit = habits.find((entry) => entry.id === habitId);
    if (habit && dateKeys.includes(dateKey) && habit.timeSlots.includes(slot) && dateKey <= todayKey) {
      return activeKey;
    }
  }
  const first = habits[0];
  if (!first) return "";
  const lastShown = dateKeys.filter((key) => key <= todayKey).at(-1) ?? todayKey;
  return cellKey(first.id, lastShown, first.timeSlots[0] ?? "default");
}
