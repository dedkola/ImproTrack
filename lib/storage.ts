"use client";

import {
  createContext,
  createElement,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useFirebaseAuth } from "@/components/firebase-auth-provider";
import {
  createBootstrapError,
  createListenerIssue,
  createMutationIssue,
  getErroredFullHistoryState,
  getIdleFullHistoryState,
  getLoadingFullHistoryState,
  getReadyFullHistoryState,
} from "@/lib/storage-errors";
import {
  deleteUserHabit,
  fetchAllRecords,
  fetchRecordsInRange,
  listenToUserHabits,
  listenToUserRecordsInRange,
  saveUserHabit,
  saveUserHabitOrder,
  saveUserHabitSlugs,
  saveUserRecordSlots,
  updateUserHabitFields,
} from "@/lib/firebase/habit-store";
import {
  getNormalizedFrequency,
  HabitDefinition,
  isBrokenSlug,
  makeUniqueSlug,
  normalizeTimeSlots,
  safeDecodeURIComponent,
  slugify,
} from "@/lib/habits";
import {
  getNextSortOrder,
  normalizeHabits,
  normalizeTone,
  sortHabits,
} from "@/lib/storage-habit-normalization";
import {
  areSlotRecordsEqual,
  getPendingPatchKey,
  mergePendingRecordPatches,
  mergeRecordLayers,
  resolveSlotValue,
  upsertDaySlots,
  parsePendingPatchKey,
} from "@/lib/storage-records";
import type {
  HabitMutationInput,
  HabitRecords,
  HabitStorageBootstrapError,
  HabitStorageFullHistoryState,
  HabitStorageSyncIssue,
  HabitStorageSyncState,
  PendingRecordPatches,
} from "@/lib/storage-types";
import {
  endOfMonth,
  startOfMonth,
  toDateKey,
  toYearMonth,
} from "@/lib/date";

export type {
  DayRecords,
  HabitMutationInput,
  HabitRecords,
  HabitStorageBootstrapError,
  HabitStorageFullHistoryState,
  HabitStorageMutationError,
  HabitStorageMutationKind,
  HabitStorageSyncIssue,
  HabitStorageSyncState,
  SlotRecords,
} from "@/lib/storage-types";

type HabitStorageContextValue = {
  habits: HabitDefinition[];
  activeHabits: HabitDefinition[];
  archivedHabits: HabitDefinition[];
  records: HabitRecords;
  isLoading: boolean;
  bootstrapError: HabitStorageBootstrapError | null;
  syncState: HabitStorageSyncState;
  fullHistoryState: HabitStorageFullHistoryState;
  addHabit: (habit: HabitMutationInput) => Promise<void>;
  updateHabit: (
    id: string,
    updates: Partial<Omit<HabitDefinition, "id" | "createdAt">>,
  ) => Promise<void>;
  deleteHabit: (id: string) => Promise<void>;
  archiveHabit: (id: string) => Promise<void>;
  restoreHabit: (id: string) => Promise<void>;
  reorderHabits: (orderedHabitIds: string[]) => Promise<void>;
  toggleHabitDay: (
    habitId: string,
    dateKey: string,
    slotName?: string,
  ) => Promise<void>;
  getHabitBySlug: (slug: string) => HabitDefinition | undefined;
  loadMonth: (yearMonth: string) => Promise<void>;
  loadFullHistory: () => Promise<void>;
};

const HabitStorageContext = createContext<HabitStorageContextValue | undefined>(
  undefined,
);

function useHabitStorageContext() {
  const context = useContext(HabitStorageContext);

  if (!context) {
    throw new Error(
      "Habit storage hooks must be used within HabitStorageProvider.",
    );
  }

  return context;
}

export function HabitStorageProvider({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { user, isLoading: isAuthLoading } = useFirebaseAuth();
  const [habits, setHabits] = useState<HabitDefinition[]>([]);
  const [serverRecords, setServerRecords] = useState<HabitRecords>({});
  const [cachedRecords, setCachedRecords] = useState<HabitRecords>({});
  const [pendingRecordPatches, setPendingRecordPatches] =
    useState<PendingRecordPatches>({});
  const [isLoadingHabits, setIsLoadingHabits] = useState(true);
  const [isLoadingRecords, setIsLoadingRecords] = useState(true);
  const [bootstrapError, setBootstrapError] =
    useState<HabitStorageBootstrapError | null>(null);
  const [latestSyncIssue, setLatestSyncIssue] =
    useState<HabitStorageSyncIssue | null>(null);
  const [pendingMutationCount, setPendingMutationCount] = useState(0);
  const loadedMonthsRef = useRef<Set<string>>(new Set());
  const [fullHistoryState, setFullHistoryState] =
    useState<HabitStorageFullHistoryState>(getIdleFullHistoryState);
  const hasBootstrappedHabitsRef = useRef(false);
  const hasBootstrappedRecordsRef = useRef(false);
  const fullHistoryLoadedRef = useRef(false);
  const isLoadingFullHistoryRef = useRef(false);
  // uid of the signed-in user. Async work checks it before writing to state,
  // so results that land after sign-out (or an account switch) are dropped.
  const activeUidRef = useRef<string | null>(null);
  // uid whose first habits snapshot has arrived; gates the slug repair.
  const habitsLoadedForUidRef = useRef<string | null>(null);
  const slugRepairDoneForUidRef = useRef<string | null>(null);
  const [liveMonth, setLiveMonth] = useState(() => toYearMonth(new Date()));

  useEffect(() => {
    if (isAuthLoading) {
      setIsLoadingHabits(true);
      setIsLoadingRecords(true);
      return;
    }

    const previousUid = activeUidRef.current;
    activeUidRef.current = user?.uid ?? null;
    habitsLoadedForUidRef.current = null;
    slugRepairDoneForUidRef.current = null;

    if (!user) {
      setHabits([]);
      setServerRecords({});
      setCachedRecords({});
      setPendingRecordPatches({});
      setBootstrapError(null);
      setLatestSyncIssue(null);
      setPendingMutationCount(0);
      setIsLoadingHabits(false);
      setIsLoadingRecords(false);
      loadedMonthsRef.current = new Set();
      setFullHistoryState(getIdleFullHistoryState());
      hasBootstrappedHabitsRef.current = false;
      hasBootstrappedRecordsRef.current = false;
      fullHistoryLoadedRef.current = false;
      isLoadingFullHistoryRef.current = false;
      return;
    }

    setBootstrapError(null);
    setLatestSyncIssue(null);
    setPendingMutationCount(0);
    setFullHistoryState(getIdleFullHistoryState());
    setIsLoadingHabits(true);
    setIsLoadingRecords(true);
    hasBootstrappedHabitsRef.current = false;
    hasBootstrappedRecordsRef.current = false;
    fullHistoryLoadedRef.current = false;
    isLoadingFullHistoryRef.current = false;

    loadedMonthsRef.current = new Set();

    if (previousUid !== null && previousUid !== user.uid) {
      // Direct account switch: drop the previous account's records.
      setServerRecords({});
      setCachedRecords({});
      setPendingRecordPatches({});
    }

    const unsubscribeHabits = listenToUserHabits(
      user.uid,
      (nextHabits) => {
        hasBootstrappedHabitsRef.current = true;
        habitsLoadedForUidRef.current = user.uid;
        setHabits(sortHabits(normalizeHabits(nextHabits)));
        setIsLoadingHabits(false);
      },
      (nextError) => {
        if (!hasBootstrappedHabitsRef.current) {
          setBootstrapError(
            createBootstrapError("habits", nextError, "Unable to load habits."),
          );
          setHabits([]);
          setIsLoadingHabits(false);
          return;
        }

        setLatestSyncIssue(
          createListenerIssue("habits", nextError, "Unable to sync habits."),
        );
      },
    );

    return () => {
      unsubscribeHabits();
    };
  }, [isAuthLoading, user]);

  // Keep `liveMonth` in step with the calendar, so a tab left open across a
  // month boundary moves its live record subscription to the new month.
  useEffect(() => {
    const syncLiveMonth = () => setLiveMonth(toYearMonth(new Date()));
    const intervalId = window.setInterval(syncLiveMonth, 60_000);
    document.addEventListener("visibilitychange", syncLiveMonth);

    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", syncLiveMonth);
    };
  }, []);

  // Live subscription to the current month's records.
  useEffect(() => {
    if (isAuthLoading || !user) {
      return;
    }

    const [year, month] = liveMonth.split("-").map(Number);
    const monthDate = new Date(year, month - 1, 1);
    const fromKey = toDateKey(startOfMonth(monthDate));
    const toKey = toDateKey(endOfMonth(monthDate));
    loadedMonthsRef.current = new Set([...loadedMonthsRef.current, liveMonth]);
    let latestSnapshot: HabitRecords = {};

    const unsubscribeRecords = listenToUserRecordsInRange(
      user.uid,
      fromKey,
      toKey,
      (nextRecords) => {
        hasBootstrappedRecordsRef.current = true;
        latestSnapshot = nextRecords;
        setServerRecords(nextRecords);
        setIsLoadingRecords(false);
      },
      (nextError) => {
        if (!hasBootstrappedRecordsRef.current) {
          setBootstrapError(
            createBootstrapError("records", nextError, "Unable to load records."),
          );
          setServerRecords({});
          setPendingRecordPatches({});
          setIsLoadingRecords(false);
          return;
        }

        setLatestSyncIssue(
          createListenerIssue("records", nextError, "Unable to sync records."),
        );
      },
    );

    return () => {
      unsubscribeRecords();
      // When the live month moves on, keep the outgoing month's data as a
      // cached layer so it doesn't disappear from the UI. On sign-out or an
      // account switch the auth effect runs next and clears the cache.
      setCachedRecords((current) => mergeRecordLayers(current, latestSnapshot));
    };
  }, [isAuthLoading, user, liveMonth]);

  // One-time repair of empty / suffix-only slugs created by the old
  // ASCII-only slugify for non-Latin habit names.
  useEffect(() => {
    if (
      !user ||
      habitsLoadedForUidRef.current !== user.uid ||
      slugRepairDoneForUidRef.current === user.uid
    ) {
      return;
    }

    slugRepairDoneForUidRef.current = user.uid;
    const brokenHabits = habits.filter((habit) => isBrokenSlug(habit.slug));
    if (brokenHabits.length === 0) return;

    const takenSlugs = new Set(
      habits
        .filter((habit) => !isBrokenSlug(habit.slug))
        .map((habit) => habit.slug),
    );
    const repairs = brokenHabits.map((habit) => {
      const slug = makeUniqueSlug(slugify(habit.name), (candidate) =>
        takenSlugs.has(candidate),
      );
      takenSlugs.add(slug);
      return { habitId: habit.id, slug };
    });

    saveUserHabitSlugs(user.uid, repairs).catch((nextError: unknown) => {
      console.error("[storage] Failed to repair habit slugs.", nextError);
    });
  }, [habits, user]);

  const persistedRecords = useMemo(
    () => mergeRecordLayers(cachedRecords, serverRecords),
    [cachedRecords, serverRecords],
  );

  useEffect(() => {
    setPendingRecordPatches((current) => {
      let hasChanges = false;
      const nextPatches = { ...current };

      Object.entries(current).forEach(([patchKey, slots]) => {
        const { habitId, dateKey } = parsePendingPatchKey(patchKey);
        const persistedSlots = persistedRecords[habitId]?.[dateKey];

        if (areSlotRecordsEqual(persistedSlots, slots)) {
          delete nextPatches[patchKey];
          hasChanges = true;
        }
      });

      return hasChanges ? nextPatches : current;
    });
  }, [persistedRecords]);

  const mergedRecords = useMemo(
    () => mergePendingRecordPatches(persistedRecords, pendingRecordPatches),
    [pendingRecordPatches, persistedRecords],
  );

  const loadMonth = useCallback(
    async (yearMonth: string) => {
      if (
        !user ||
        loadedMonthsRef.current.has(yearMonth) ||
        fullHistoryLoadedRef.current
      )
        return;

      loadedMonthsRef.current = new Set([
        ...loadedMonthsRef.current,
        yearMonth,
      ]);

      const [yearStr, monthStr] = yearMonth.split("-").map(Number);
      const monthDate = new Date(yearStr, monthStr - 1, 1);
      const fromKey = toDateKey(startOfMonth(monthDate));
      const toKey = toDateKey(endOfMonth(monthDate));

      try {
        const fetched = await fetchRecordsInRange(user.uid, fromKey, toKey);
        if (activeUidRef.current !== user.uid) return;
        // This month was not loaded before, so anything already cached for it
        // comes from toggles made while the fetch was in flight: keep those.
        setCachedRecords((current) => mergeRecordLayers(fetched, current));
      } catch (nextError) {
        console.error(`[storage] Failed to load records for ${yearMonth}.`, nextError);
        loadedMonthsRef.current = new Set(
          [...loadedMonthsRef.current].filter((m) => m !== yearMonth),
        );
      }
    },
    [user],
  );

  const loadFullHistory = useCallback(async () => {
    if (
      !user ||
      fullHistoryLoadedRef.current ||
      isLoadingFullHistoryRef.current
    ) {
      return;
    }

    isLoadingFullHistoryRef.current = true;
    setFullHistoryState(getLoadingFullHistoryState());

    try {
      const fetched = await fetchAllRecords(user.uid);
      if (activeUidRef.current !== user.uid) return;
      setCachedRecords((current) => mergeRecordLayers(current, fetched));
      fullHistoryLoadedRef.current = true;
      setFullHistoryState(getReadyFullHistoryState());
    } catch (nextError) {
      if (activeUidRef.current !== user.uid) return;
      fullHistoryLoadedRef.current = false;
      setFullHistoryState(
        getErroredFullHistoryState(
          nextError,
          "Unable to load your full history right now.",
        ),
      );
    } finally {
      isLoadingFullHistoryRef.current = false;
    }
  }, [user]);

  const beginMutation = useCallback(() => {
    setPendingMutationCount((current) => current + 1);
    setLatestSyncIssue((current) =>
      current?.kind === "mutation" ? null : current,
    );
  }, []);

  const finishMutation = useCallback((issue?: HabitStorageSyncIssue) => {
    setPendingMutationCount((current) => Math.max(0, current - 1));
    setLatestSyncIssue((current) => {
      if (issue) {
        return issue;
      }

      return current?.kind === "mutation" ? null : current;
    });
  }, []);

  const isRecordPending = useCallback(
    (habitId: string, dateKey: string) =>
      Boolean(pendingRecordPatches[getPendingPatchKey(habitId, dateKey)]),
    [pendingRecordPatches],
  );

  const latestMutationError =
    latestSyncIssue?.kind === "mutation" ? latestSyncIssue : null;
  const pendingRecordCount = Object.keys(pendingRecordPatches).length;
  const isSyncing = pendingMutationCount > 0 || pendingRecordCount > 0;

  const syncState = useMemo(
    () => ({
      isSyncing,
      pendingMutationCount,
      pendingRecordCount,
      latestIssue: latestSyncIssue,
      latestMutationError,
      isRecordPending,
    }),
    [
      isRecordPending,
      isSyncing,
      latestMutationError,
      latestSyncIssue,
      pendingMutationCount,
      pendingRecordCount,
    ],
  );

  const addHabit = useCallback(
    async (habit: HabitMutationInput) => {
      if (!user) return;

      beginMutation();

      const normalizedFrequency = getNormalizedFrequency(
        habit.frequencyPerDay,
        habit.timeSlots,
      );
      const baseSlug = slugify(habit.name);
      const id = `${baseSlug}-${Date.now().toString(36)}`;
      const finalSlug = makeUniqueSlug(baseSlug, (candidate) =>
        habits.some((entry) => entry.slug === candidate),
      );

      const nextHabit: HabitDefinition = {
        ...habit,
        id,
        slug: finalSlug,
        frequencyPerDay: normalizedFrequency,
        timeSlots: normalizeTimeSlots(normalizedFrequency, habit.timeSlots),
        archived: false,
        createdAt: new Date().toISOString(),
        sortOrder: getNextSortOrder(habits),
        tone: normalizeTone(habit.tone),
      };

      try {
        await saveUserHabit(user.uid, nextHabit);
        finishMutation();
      } catch (nextError) {
        finishMutation(
          createMutationIssue(
            "add-habit",
            nextError,
            "Unable to create habit.",
          ),
        );
      }
    },
    [beginMutation, finishMutation, habits, user],
  );

  const updateHabit = useCallback(
    async (
      id: string,
      updates: Partial<Omit<HabitDefinition, "id" | "createdAt">>,
    ) => {
      if (!user) return;

      const currentHabit = habits.find((habit) => habit.id === id);
      if (!currentHabit) return;

      beginMutation();

      const merged = { ...currentHabit, ...updates };
      const normalizedFrequency = getNormalizedFrequency(
        merged.frequencyPerDay,
        merged.timeSlots,
      );
      let nextSlug = merged.slug;

      if (updates.name && updates.name !== currentHabit.name) {
        nextSlug = makeUniqueSlug(slugify(updates.name), (candidate) =>
          habits.some((habit) => habit.id !== id && habit.slug === candidate),
        );
      }

      const nextHabit: HabitDefinition = {
        ...merged,
        slug: nextSlug,
        frequencyPerDay: normalizedFrequency,
        timeSlots: normalizeTimeSlots(normalizedFrequency, merged.timeSlots),
        tone: normalizeTone(merged.tone),
      };

      try {
        await saveUserHabit(user.uid, nextHabit);
        finishMutation();
      } catch (nextError) {
        finishMutation(
          createMutationIssue(
            "update-habit",
            nextError,
            "Unable to update habit.",
          ),
        );
      }
    },
    [beginMutation, finishMutation, habits, user],
  );

  const deleteHabit = useCallback(
    async (id: string) => {
      if (!user) return;

      beginMutation();

      try {
        await deleteUserHabit(user.uid, id);
        finishMutation();
      } catch (nextError) {
        finishMutation(
          createMutationIssue(
            "delete-habit",
            nextError,
            "Unable to delete habit.",
          ),
        );
      }
    },
    [beginMutation, finishMutation, user],
  );

  const archiveHabit = useCallback(
    async (id: string) => {
      const currentHabit = habits.find((habit) => habit.id === id);
      if (!user || !currentHabit) return;

      beginMutation();

      try {
        await updateUserHabitFields(user.uid, id, { archived: true });
        finishMutation();
      } catch (nextError) {
        finishMutation(
          createMutationIssue(
            "archive-habit",
            nextError,
            "Unable to archive habit.",
          ),
        );
      }
    },
    [beginMutation, finishMutation, habits, user],
  );

  const restoreHabit = useCallback(
    async (id: string) => {
      const currentHabit = habits.find((habit) => habit.id === id);
      if (!user || !currentHabit) return;

      beginMutation();

      const fields =
        typeof currentHabit.sortOrder === "number"
          ? { archived: false }
          : { archived: false, sortOrder: getNextSortOrder(habits) };

      try {
        await updateUserHabitFields(user.uid, id, fields);
        finishMutation();
      } catch (nextError) {
        finishMutation(
          createMutationIssue(
            "restore-habit",
            nextError,
            "Unable to restore habit.",
          ),
        );
      }
    },
    [beginMutation, finishMutation, habits, user],
  );

  const reorderHabits = useCallback(
    async (orderedHabitIds: string[]) => {
      if (!user) return;

      const sanitizedIds = orderedHabitIds.filter((habitId, index) => {
        if (orderedHabitIds.indexOf(habitId) !== index) {
          return false;
        }

        return habits.some((habit) => habit.id === habitId);
      });

      if (sanitizedIds.length === 0) {
        return;
      }

      const previousHabits = habits;
      const nextSortOrderById = new Map(
        sanitizedIds.map((habitId, index) => [habitId, index]),
      );
      const nextHabits = sortHabits(
        habits.map((habit) =>
          nextSortOrderById.has(habit.id)
            ? {
                ...habit,
                sortOrder: nextSortOrderById.get(habit.id),
              }
            : habit,
        ),
      );

      setHabits(nextHabits);
      beginMutation();

      try {
        await saveUserHabitOrder(user.uid, sanitizedIds);
        finishMutation();
      } catch (nextError) {
        setHabits(previousHabits);
        finishMutation(
          createMutationIssue(
            "reorder-habits",
            nextError,
            "Unable to reorder habits.",
          ),
        );
      }
    },
    [beginMutation, finishMutation, habits, user],
  );

  const toggleHabitDay = useCallback(
    async (habitId: string, dateKey: string, slotName: string = "default") => {
      if (!user) return;

      const currentHabit = habits.find((habit) => habit.id === habitId);
      const allowSingleSlotFallback =
        (currentHabit?.timeSlots.length ?? 0) <= 1;
      const daySlots = mergedRecords[habitId]?.[dateKey] ?? {};
      const previousSlots = { ...daySlots };
      const nextValue = !resolveSlotValue(daySlots, slotName, {
        fallbackToAny: allowSingleSlotFallback,
      });
      const nextSlots = allowSingleSlotFallback
        ? { [slotName]: nextValue }
        : {
            ...daySlots,
            [slotName]: nextValue,
          };
      const patchKey = getPendingPatchKey(habitId, dateKey);

      setPendingRecordPatches((current) => ({
        ...current,
        [patchKey]: nextSlots,
      }));
      beginMutation();

      try {
        await saveUserRecordSlots(user.uid, dateKey, habitId, nextSlots, {
          useLegacyBoolean: allowSingleSlotFallback,
        });
        if (activeUidRef.current !== user.uid) return;
        setCachedRecords((current) =>
          upsertDaySlots(current, habitId, dateKey, nextSlots),
        );
        finishMutation();
      } catch (nextError) {
        setPendingRecordPatches((current) => {
          const nextPatches = { ...current };

          if (Object.keys(previousSlots).length === 0) {
            delete nextPatches[patchKey];
          } else {
            nextPatches[patchKey] = previousSlots;
          }

          return nextPatches;
        });
        finishMutation(
          createMutationIssue(
            "toggle-record",
            nextError,
            "Unable to save record.",
          ),
        );
      }
    },
    [beginMutation, finishMutation, habits, mergedRecords, user],
  );

  const getHabitBySlug = useCallback(
    (slug: string) => {
      // Route params may arrive percent-encoded for non-Latin slugs.
      const decodedSlug = safeDecodeURIComponent(slug);
      return habits.find((habit) => habit.slug === decodedSlug);
    },
    [habits],
  );

  const activeHabits = useMemo(
    () => habits.filter((habit) => !habit.archived),
    [habits],
  );
  const archivedHabits = useMemo(
    () => habits.filter((habit) => habit.archived),
    [habits],
  );
  const isLoading =
    isAuthLoading || (!!user && (isLoadingHabits || isLoadingRecords));

  const value = useMemo(
    () => ({
      habits,
      activeHabits,
      archivedHabits,
      records: mergedRecords,
      isLoading,
      bootstrapError,
      syncState,
      fullHistoryState,
      addHabit,
      updateHabit,
      deleteHabit,
      archiveHabit,
      restoreHabit,
      reorderHabits,
      toggleHabitDay,
      getHabitBySlug,
      loadMonth,
      loadFullHistory,
    }),
    [
      habits,
      activeHabits,
      archivedHabits,
      mergedRecords,
      isLoading,
      bootstrapError,
      syncState,
      fullHistoryState,
      addHabit,
      updateHabit,
      deleteHabit,
      archiveHabit,
      restoreHabit,
      reorderHabits,
      toggleHabitDay,
      getHabitBySlug,
      loadMonth,
      loadFullHistory,
    ],
  );

  return createElement(HabitStorageContext.Provider, { value }, children);
}

export function useHabits() {
  const {
    habits,
    activeHabits,
    archivedHabits,
    isLoading,
    bootstrapError,
    syncState,
    addHabit,
    updateHabit,
    deleteHabit,
    archiveHabit,
    restoreHabit,
    reorderHabits,
    getHabitBySlug,
  } = useHabitStorageContext();

  return {
    habits,
    activeHabits,
    archivedHabits,
    isLoading,
    bootstrapError,
    syncState,
    addHabit,
    updateHabit,
    deleteHabit,
    archiveHabit,
    restoreHabit,
    reorderHabits,
    getHabitBySlug,
  };
}

export function useHabitRecords(_habits: HabitDefinition[]) {
  const {
    records,
    toggleHabitDay,
    isLoading,
    bootstrapError,
    syncState,
    loadMonth,
    loadFullHistory,
    fullHistoryState,
  } = useHabitStorageContext();

  return {
    records,
    toggleHabitDay,
    isLoading,
    bootstrapError,
    syncState,
    loadMonth,
    loadFullHistory,
    fullHistoryState,
  };
}
