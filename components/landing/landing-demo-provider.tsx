"use client";

import { createContext, useContext, useMemo, useReducer } from "react";
import {
  cellKey,
  createDemoData,
  type DemoHabit,
  type DemoHabitId,
} from "@/components/landing/landing-demo";
import type { HabitRecords } from "@/lib/storage-types";

type DemoState = {
  habits: DemoHabit[];
  records: HabitRecords;
  /** The last toggled square; every mockup showing it plays the pop. */
  pulse: { key: string; count: number } | null;
  /** Bumps on every change; the sync mockup reacts to it. */
  revision: number;
};

type DemoAction =
  | { type: "toggle"; habitId: DemoHabitId; dateKey: string; slot: string }
  | { type: "reorder"; habitId: DemoHabitId; targetId: DemoHabitId }
  | { type: "archive"; habitId: DemoHabitId }
  | { type: "restore"; habitId: DemoHabitId }
  | { type: "remove"; habitId: DemoHabitId };

function reducer(state: DemoState, action: DemoAction): DemoState {
  const revision = state.revision + 1;

  switch (action.type) {
    case "toggle": {
      const { habitId, dateKey, slot } = action;
      const habitRecords = state.records[habitId] ?? {};
      const day = habitRecords[dateKey] ?? {};
      return {
        ...state,
        revision,
        records: {
          ...state.records,
          [habitId]: {
            ...habitRecords,
            [dateKey]: { ...day, [slot]: day[slot] !== true },
          },
        },
        pulse: {
          key: cellKey(habitId, dateKey, slot),
          count: (state.pulse?.count ?? 0) + 1,
        },
      };
    }
    case "reorder": {
      const from = state.habits.findIndex((habit) => habit.id === action.habitId);
      const to = state.habits.findIndex((habit) => habit.id === action.targetId);
      if (from < 0 || to < 0 || from === to) return state;
      const habits = [...state.habits];
      const [moved] = habits.splice(from, 1);
      habits.splice(to, 0, moved);
      return { ...state, revision, habits };
    }
    case "archive":
    case "restore": {
      const archived = action.type === "archive";
      return {
        ...state,
        revision,
        habits: state.habits.map((habit) =>
          habit.id === action.habitId ? { ...habit, archived } : habit,
        ),
      };
    }
    case "remove": {
      const records = { ...state.records };
      delete records[action.habitId];
      return {
        ...state,
        revision,
        records,
        habits: state.habits.filter((habit) => habit.id !== action.habitId),
      };
    }
  }
}

type DemoContextValue = {
  todayKey: string;
  /** Every demo day, oldest first; the last one is today. */
  days: string[];
  habits: DemoHabit[];
  active: DemoHabit[];
  archived: DemoHabit[];
  records: HabitRecords;
  pulse: DemoState["pulse"];
  revision: number;
  toggle: (habitId: DemoHabitId, dateKey: string, slot: string) => void;
  reorder: (habitId: DemoHabitId, targetId: DemoHabitId) => void;
  archive: (habitId: DemoHabitId) => void;
  restore: (habitId: DemoHabitId) => void;
  remove: (habitId: DemoHabitId) => void;
};

const DemoContext = createContext<DemoContextValue | null>(null);

export function LandingDemoProvider({
  anchorKey,
  children,
}: {
  /** Today for the demo, as a date key computed on the server. */
  anchorKey: string;
  children: React.ReactNode;
}) {
  const initial = useMemo(() => createDemoData(anchorKey), [anchorKey]);
  const [state, dispatch] = useReducer(reducer, null, () => ({
    habits: initial.habits,
    records: initial.records,
    pulse: null,
    revision: 0,
  }));

  const value = useMemo<DemoContextValue>(() => {
    const days = initial.days;
    const todayKey = days[days.length - 1];
    return {
      todayKey,
      days,
      habits: state.habits,
      active: state.habits.filter((habit) => !habit.archived),
      archived: state.habits.filter((habit) => habit.archived),
      records: state.records,
      pulse: state.pulse,
      revision: state.revision,
      toggle: (habitId, dateKey, slot) => {
        // Days that have not happened yet stay locked, as in the app.
        if (dateKey > todayKey) return;
        dispatch({ type: "toggle", habitId, dateKey, slot });
      },
      reorder: (habitId, targetId) => dispatch({ type: "reorder", habitId, targetId }),
      archive: (habitId) => dispatch({ type: "archive", habitId }),
      restore: (habitId) => dispatch({ type: "restore", habitId }),
      remove: (habitId) => dispatch({ type: "remove", habitId }),
    };
  }, [initial.days, state]);

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const value = useContext(DemoContext);
  if (!value) throw new Error("useDemo must be used inside LandingDemoProvider.");
  return value;
}
