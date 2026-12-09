"use client";

import { Check, Flame, Minus, Plus, Shuffle } from "lucide-react";
import { useId, useMemo, useState } from "react";
import { HabitIcon } from "@/components/habit-icon";
import { useLandingCopy } from "@/components/landing/landing-copy-provider";
import { useDemo } from "@/components/landing/landing-demo-provider";
import { PRESET_COLORS, createBuilderHistory } from "@/components/landing/landing-demo";
import { HabitBadge, useDemoText, type CSSVars } from "@/components/landing/demo-ui";
import { HABIT_ICON_NAMES } from "@/lib/habits";
import { fmt } from "@/lib/landing-copy";

const MAX_SLOTS = 10;

type BuilderState = {
  /** null until the visitor types, so the default follows the locale. */
  name: string | null;
  icon: string;
  color: string;
  count: number;
  /** Custom names by slot index; blank falls back to the default. */
  slotNames: string[];
  showStreak: boolean;
  today: boolean[];
};

/** Section 2: a working copy of the habit form with a live preview row. */
export function BuilderMock() {
  const copy = useLandingCopy();
  const text = useDemoText();
  const { days } = useDemo();
  const formId = useId();
  const history = useMemo(() => createBuilderHistory(), []);
  const [state, setState] = useState<BuilderState>({
    name: null,
    icon: "Droplet",
    color: PRESET_COLORS[0],
    count: 3,
    slotNames: [],
    showStreak: true,
    today: [true, true, false],
  });
  // The random-color button walks a fixed sequence so renders stay pure.
  const [randomStep, setRandomStep] = useState(0);

  const name = state.name ?? copy.builder.defaultName;
  const slotLabel = (index: number) => state.slotNames[index]?.trim() || text.slot(index);
  const doneToday = state.today.filter(Boolean).length;
  const isDoneToday = doneToday === state.count;
  const isPastDone = (day: number) => history[day].slice(0, state.count).every(Boolean);

  let streak = isDoneToday ? 1 : 0;
  for (let day = 5; day >= 0 && isPastDone(day); day -= 1) streak += 1;

  const status = isDoneToday
    ? state.count === 1
      ? copy.builder.statusDoneOne
      : fmt(copy.builder.statusDoneMany, { total: state.count })
    : state.count === 1
      ? copy.builder.statusOpenOne
      : fmt(copy.builder.statusOpenMany, { done: doneToday, total: state.count });

  const setCount = (next: number) => {
    const count = Math.max(1, Math.min(MAX_SLOTS, next));
    setState((current) => ({
      ...current,
      count,
      today: Array.from({ length: count }, (_, index) => current.today[index] ?? false),
    }));
  };

  const toggleToday = (index: number) =>
    setState((current) => ({
      ...current,
      today: current.today.map((value, slot) => (slot === index ? !value : value)),
    }));

  const pickRandomColor = () => {
    const step = randomStep + 1;
    // Spread hues around the wheel with the golden angle.
    const hue = Math.round((step * 137.508) % 360);
    setRandomStep(step);
    setState((current) => ({ ...current, color: hslToHex(hue, 70, 45) }));
  };

  const previewDays = days.slice(-7);
  const cellStyle = { "--c": state.color } as CSSVars;

  return (
    <div className="lp-build">
      <form className="lp-win" onSubmit={(event) => event.preventDefault()}>
        <div className="lp-bar">
          <span>{copy.builder.formTitle}</span>
        </div>
        <div className="lp-fb">
          <label className="lp-fl" htmlFor={`${formId}-name`}>
            {copy.builder.name}
          </label>
          <input
            id={`${formId}-name`}
            className="lp-input"
            value={name}
            maxLength={40}
            autoComplete="off"
            onChange={(event) => setState((current) => ({ ...current, name: event.target.value }))}
          />

          <span className="lp-fl" id={`${formId}-icon`}>
            {copy.builder.icon}
          </span>
          <div className="lp-icons" role="group" aria-labelledby={`${formId}-icon`}>
            {HABIT_ICON_NAMES.map((icon) => (
              <button
                key={icon}
                type="button"
                aria-pressed={state.icon === icon}
                aria-label={icon}
                onClick={() => setState((current) => ({ ...current, icon }))}
              >
                <HabitIcon name={icon} size={18} />
              </button>
            ))}
          </div>

          <span className="lp-fl" id={`${formId}-color`}>
            {copy.builder.color}
          </span>
          <div className="lp-swatches" role="group" aria-labelledby={`${formId}-color`}>
            {PRESET_COLORS.map((color, index) => (
              <button
                key={color}
                type="button"
                className="lp-swatch"
                aria-pressed={state.color === color}
                aria-label={copy.builder.colorNames[index] ?? color}
                style={{ "--c": color } as CSSVars}
                onClick={() => setState((current) => ({ ...current, color }))}
              />
            ))}
            <button
              type="button"
              className="lp-ib"
              aria-label={copy.builder.randomColor}
              onClick={pickRandomColor}
            >
              <Shuffle size={18} aria-hidden="true" />
            </button>
            <label className="lp-cp">
              <input
                type="color"
                value={state.color}
                onChange={(event) =>
                  setState((current) => ({ ...current, color: event.target.value }))
                }
              />
              <span>{copy.builder.anyColor}</span>
            </label>
          </div>

          <div className="lp-row2">
            <div>
              <span className="lp-fl" id={`${formId}-count`}>
                {copy.builder.timesPerDay}
              </span>
              <br />
              <div className="lp-step" role="group" aria-labelledby={`${formId}-count`}>
                <button
                  type="button"
                  aria-label={copy.builder.fewer}
                  disabled={state.count <= 1}
                  onClick={() => setCount(state.count - 1)}
                >
                  <Minus size={18} aria-hidden="true" />
                </button>
                <output aria-live="polite">{state.count}</output>
                <button
                  type="button"
                  aria-label={copy.builder.more}
                  disabled={state.count >= MAX_SLOTS}
                  onClick={() => setCount(state.count + 1)}
                >
                  <Plus size={18} aria-hidden="true" />
                </button>
              </div>
            </div>
            <label className="lp-tg">
              <input
                type="checkbox"
                checked={state.showStreak}
                onChange={(event) =>
                  setState((current) => ({ ...current, showStreak: event.target.checked }))
                }
              />
              <span />
              {copy.builder.showStreak}
            </label>
          </div>

          <span className="lp-fl">{copy.builder.slotNames}</span>
          {state.count === 1 ? (
            <p className="lp-mut" style={{ fontSize: 14 }}>
              {copy.builder.oneSlot}
            </p>
          ) : (
            <div className="lp-slots">
              {Array.from({ length: state.count }, (_, index) => (
                <label key={index}>
                  <span>{index + 1}</span>
                  <input
                    className="lp-input"
                    value={state.slotNames[index] ?? text.slot(index)}
                    maxLength={24}
                    aria-label={fmt(copy.builder.slotNameAria, { n: index + 1 })}
                    onChange={(event) =>
                      setState((current) => {
                        const slotNames = [...current.slotNames];
                        slotNames[index] = event.target.value;
                        return { ...current, slotNames };
                      })
                    }
                  />
                </label>
              ))}
            </div>
          )}
        </div>
      </form>

      <div className="lp-win">
        <div className="lp-bar">
          <span>{copy.builder.previewTitle}</span>
        </div>
        <div className="lp-pb">
          <div className="lp-hname lp-hname-big">
            <HabitBadge habit={{ icon: state.icon, color: state.color }} />
            <span className="lp-nm">{name.trim() || copy.builder.untitled}</span>
            {state.showStreak && streak > 1 ? (
              <span className="lp-stk">
                <Flame size={12} strokeWidth={2.4} aria-hidden="true" />
                {streak}
              </span>
            ) : null}
          </div>

          <div className="lp-pg" aria-hidden="true">
            {previewDays.map((dateKey, day) => {
              const isToday = day === 6;
              const slots = isToday ? state.today : history[day].slice(0, state.count);
              return (
                <div className="lp-pc" key={dateKey}>
                  <span className={`lp-hd${isToday ? " is-today" : ""}`}>
                    {text.weekdayShort(dateKey)}
                    <b>{text.dayNumber(dateKey)}</b>
                  </span>
                  {state.count === 1 ? (
                    <span
                      className={`lp-cell${slots[0] ? " is-on" : ""}${isToday ? " is-today" : ""}`}
                      style={cellStyle}
                    />
                  ) : (
                    <span
                      className={`lp-cell lp-cell-m${isToday ? " is-today" : ""}`}
                      style={cellStyle}
                    >
                      {slots.map((isOn, slot) => (
                        <span key={slot} className={`lp-sl${isOn ? " is-on" : ""}`} />
                      ))}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          <div className="lp-today">
            <span className="lp-fl">{copy.builder.today}</span>
            <div className="lp-tchips">
              {state.today.map((isOn, index) => (
                <button
                  key={index}
                  type="button"
                  className="lp-tch"
                  aria-pressed={isOn}
                  style={cellStyle}
                  onClick={() => toggleToday(index)}
                >
                  {isOn ? <Check size={16} strokeWidth={2.6} aria-hidden="true" /> : null}
                  {state.count === 1 ? copy.builder.done : slotLabel(index)}
                </button>
              ))}
            </div>
            <div className="lp-prog" aria-hidden="true">
              <i
                style={{
                  width: `${(doneToday / state.count) * 100}%`,
                  background: state.color,
                }}
              />
            </div>
            <p className="lp-status" aria-live="polite" style={{ fontWeight: 600 }}>
              {status}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function hslToHex(hue: number, saturation: number, lightness: number) {
  const s = saturation / 100;
  const l = lightness / 100;
  const k = (n: number) => (n + hue / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const channel = (n: number) => {
    const value = l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return Math.round(value * 255)
      .toString(16)
      .padStart(2, "0");
  };
  return `#${channel(0)}${channel(8)}${channel(4)}`;
}
