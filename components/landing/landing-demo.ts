import { addDays, parseDateKey, toDateKey } from "@/lib/date";
import { normalizeTimeSlots } from "@/lib/habits";
import type { HabitRecords } from "@/lib/storage-types";

/**
 * Sample data behind every landing mockup. It is generated from a date key
 * that the server passes down, with integer-only randomness, so the server
 * render and the client hydrate to exactly the same squares in any time zone.
 * Nothing here is persisted.
 */

export const DEMO_DAY_COUNT = 200;

export type DemoHabitId = "steps" | "vitamins" | "read" | "gym" | "phone" | "ride";

export type DemoHabit = {
  id: DemoHabitId;
  /** A name from HABIT_ICON_NAMES, rendered with HabitIcon. */
  icon: string;
  color: string;
  /** ["default"] for one check-in a day, otherwise the slot keys. */
  timeSlots: string[];
  createdAt: string;
  archived: boolean;
};

/** The app's preset fills (Tailwind 600), in the order the habit form shows them. */
export const PRESET_COLORS = [
  "#0284c7",
  "#059669",
  "#7c3aed",
  "#d97706",
  "#e11d48",
  "#0d9488",
  "#4f46e5",
  "#475569",
] as const;

type HabitSeed = {
  id: DemoHabitId;
  icon: string;
  color: string;
  slots: number;
  /** Chance of a check-in on a weekday. */
  chance: number;
  /** Multiplier for Saturdays and Sundays. */
  weekend: number;
  archived?: boolean;
};

const HABIT_SEEDS: HabitSeed[] = [
  { id: "steps", icon: "Footprints", color: "#0284c7", slots: 1, chance: 0.76, weekend: 0.6 },
  { id: "vitamins", icon: "Pill", color: "#d97706", slots: 3, chance: 0.93, weekend: 0.9 },
  { id: "read", icon: "BookOpen", color: "#7c3aed", slots: 1, chance: 0.8, weekend: 0.9 },
  { id: "gym", icon: "Dumbbell", color: "#059669", slots: 1, chance: 0.5, weekend: 0.3 },
  { id: "phone", icon: "Moon", color: "#e11d48", slots: 1, chance: 0.66, weekend: 0.45 },
  { id: "ride", icon: "Bike", color: "#0d9488", slots: 1, chance: 0.3, weekend: 2.2, archived: true },
];

/** Today's state per habit, so the hero opens with a half-finished day. */
const TODAY_STATE: Record<DemoHabitId, boolean[]> = {
  steps: [false],
  vitamins: [true, true, false],
  read: [false],
  gym: [true],
  phone: [false],
  ride: [false],
};

/** Park–Miller generator: exact integer math, identical in every engine. */
function createRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

/** A gentle 34-day wave between -1 and 1, without floating-point trig. */
function wave(index: number) {
  const phase = (index % 34) / 17;
  const triangle = phase <= 1 ? phase : 2 - phase;
  return triangle * 2 - 1;
}

/** The last DEMO_DAY_COUNT date keys, oldest first, ending on the anchor. */
export function getDemoDays(anchorKey: string) {
  const anchor = parseDateKey(anchorKey);
  return Array.from({ length: DEMO_DAY_COUNT }, (_, index) =>
    toDateKey(addDays(anchor, index - (DEMO_DAY_COUNT - 1))),
  );
}

export function createDemoData(anchorKey: string) {
  const days = getDemoDays(anchorKey);
  const last = days.length - 1;
  const random = createRandom(11);
  // Noon local time, so new Date(createdAt) lands on the same day everywhere.
  const createdAt = `${days[0]}T12:00:00`;
  const records: HabitRecords = {};

  const habits: DemoHabit[] = HABIT_SEEDS.map((seed) => {
    const timeSlots = normalizeTimeSlots(seed.slots);
    const habitRecords: HabitRecords[string] = {};

    days.forEach((dateKey, index) => {
      const weekday = parseDateKey(dateKey).getDay();
      const isWeekend = weekday === 0 || weekday === 6;
      const chance = Math.min(
        0.97,
        (isWeekend ? seed.chance * seed.weekend : seed.chance) + 0.06 * wave(index),
      );
      const slotState: Record<string, boolean> = {};
      timeSlots.forEach((slot, slotIndex) => {
        slotState[slot] = random() < chance - slotIndex * 0.05;
      });
      habitRecords[dateKey] = slotState;
    });

    const setDay = (index: number, values: boolean[]) => {
      const slotState: Record<string, boolean> = {};
      timeSlots.forEach((slot, slotIndex) => {
        slotState[slot] = values[slotIndex] ?? values[0];
      });
      habitRecords[days[index]] = slotState;
    };

    if (seed.id === "read") {
      // A 19-day best run, a missed day, then a 13-day run through yesterday,
      // so the streak calendar shows both.
      setDay(last - 34, [false]);
      for (let index = last - 33; index <= last - 15; index += 1) setDay(index, [true]);
      setDay(last - 14, [false]);
      for (let index = last - 13; index < last; index += 1) setDay(index, [true]);
    }

    if (seed.id === "vitamins") {
      // Every dose for the last five days, so the habit page has a live streak.
      for (let index = last - 5; index < last; index += 1) setDay(index, [true]);
    }

    if (seed.id === "ride") {
      // Archived about ten weeks ago.
      for (let index = last - 70; index <= last; index += 1) setDay(index, [false]);
    }

    setDay(last, TODAY_STATE[seed.id]);
    records[seed.id] = habitRecords;

    return {
      id: seed.id,
      icon: seed.icon,
      color: seed.color,
      timeSlots,
      createdAt,
      archived: seed.archived ?? false,
    };
  });

  return { days, habits, records };
}

export function cellKey(habitId: string, dateKey: string, slot: string) {
  return `${habitId}|${dateKey}|${slot}`;
}

export function isSlotOn(
  records: HabitRecords,
  habitId: string,
  dateKey: string,
  slot: string,
) {
  return records[habitId]?.[dateKey]?.[slot] === true;
}

/** Seeded pattern for the habit builder's six past days (up to ten slots). */
export function createBuilderHistory() {
  const random = createRandom(29);
  return Array.from({ length: 6 }, (_, day) =>
    Array.from({ length: 10 }, () => day > 1 || random() < 0.55),
  );
}
