"use client";

import type { HabitDefinition } from "@/lib/habits";
import { getFirebaseFirestore } from "@/lib/firebase/firestore";
import {
  collection,
  deleteDoc,
  deleteField,
  doc,
  documentId,
  FieldPath,
  getDocs,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type FirestoreError,
  type Unsubscribe,
} from "firebase/firestore";

type SlotRecordsMap = Record<string, boolean>;
type RecordsDocument = {
  entries?: Record<string, unknown>;
};

function habitsCollection(userId: string) {
  return collection(getFirebaseFirestore(), "users", userId, "habits");
}

function recordsCollection(userId: string) {
  return collection(getFirebaseFirestore(), "users", userId, "records");
}

function getHabitSortOrder(habit: HabitDefinition) {
  return Number.isFinite(habit.sortOrder) ? (habit.sortOrder as number) : null;
}

function compareHabits(left: HabitDefinition, right: HabitDefinition) {
  const leftSortOrder = getHabitSortOrder(left);
  const rightSortOrder = getHabitSortOrder(right);

  if (leftSortOrder !== null && rightSortOrder !== null) {
    if (leftSortOrder !== rightSortOrder) {
      return leftSortOrder - rightSortOrder;
    }
  } else if (leftSortOrder !== null) {
    return -1;
  } else if (rightSortOrder !== null) {
    return 1;
  }

  if (left.createdAt !== right.createdAt) {
    return left.createdAt.localeCompare(right.createdAt);
  }

  return left.id.localeCompare(right.id);
}

function normalizeRecordSlots(value: unknown): SlotRecordsMap | null {
  if (typeof value === "boolean") {
    return { default: value };
  }

  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return null;
  }

  const slots = Object.entries(
    value as Record<string, unknown>,
  ).reduce<SlotRecordsMap>((nextSlots, [slotName, slotValue]) => {
    if (typeof slotValue === "boolean") {
      nextSlots[slotName] = slotValue;
    }

    return nextSlots;
  }, {});

  return Object.keys(slots).length > 0 ? slots : null;
}

export function listenToUserHabits(
  userId: string,
  onChange: (habits: HabitDefinition[]) => void,
  onError?: (error: FirestoreError) => void,
): Unsubscribe {
  return onSnapshot(
    habitsCollection(userId),
    (snapshot) => {
      const habits = snapshot.docs
        .map((entry) => {
          const data = entry.data() as Partial<HabitDefinition>;

          return {
            ...data,
            id: data.id ?? entry.id,
          } as HabitDefinition;
        })
        .sort(compareHabits);

      onChange(habits);
    },
    onError,
  );
}

export type ParsedRecords = Record<string, Record<string, SlotRecordsMap>>;

function parseRecordDocs(
  docs: { id: string; data: () => unknown }[],
): ParsedRecords {
  const nextRecords: ParsedRecords = {};

  docs.forEach((entry) => {
    const data = entry.data() as RecordsDocument;
    const entries = data.entries ?? {};

    Object.entries(entries).forEach(([habitId, slots]) => {
      const normalizedSlots = normalizeRecordSlots(slots);

      if (!normalizedSlots) {
        return;
      }

      nextRecords[habitId] ??= {};
      nextRecords[habitId][entry.id] = normalizedSlots;
    });
  });

  return nextRecords;
}

export function listenToUserRecords(
  userId: string,
  onChange: (records: ParsedRecords) => void,
  onError?: (error: FirestoreError) => void,
): Unsubscribe {
  return onSnapshot(
    recordsCollection(userId),
    (snapshot) => onChange(parseRecordDocs(snapshot.docs)),
    onError,
  );
}

export function listenToUserRecordsInRange(
  userId: string,
  fromDateKey: string,
  toDateKey: string,
  onChange: (records: ParsedRecords) => void,
  onError?: (error: FirestoreError) => void,
): Unsubscribe {
  const rangeQuery = query(
    recordsCollection(userId),
    where(documentId(), ">=", fromDateKey),
    where(documentId(), "<=", toDateKey),
  );

  return onSnapshot(
    rangeQuery,
    (snapshot) => onChange(parseRecordDocs(snapshot.docs)),
    onError,
  );
}

export async function fetchRecordsInRange(
  userId: string,
  fromDateKey: string,
  toDateKey: string,
): Promise<ParsedRecords> {
  const rangeQuery = query(
    recordsCollection(userId),
    where(documentId(), ">=", fromDateKey),
    where(documentId(), "<=", toDateKey),
  );
  const snapshot = await getDocs(rangeQuery);
  return parseRecordDocs(snapshot.docs);
}

export async function fetchAllRecords(userId: string): Promise<ParsedRecords> {
  const snapshot = await getDocs(recordsCollection(userId));
  return parseRecordDocs(snapshot.docs);
}

export async function saveUserHabit(userId: string, habit: HabitDefinition) {
  await setDoc(
    doc(getFirebaseFirestore(), "users", userId, "habits", habit.id),
    {
      ...habit,
      _updatedAt: serverTimestamp(),
    },
  );
}

export async function saveUserHabitOrder(
  userId: string,
  orderedHabitIds: string[],
) {
  const firestore = getFirebaseFirestore();
  const batch = writeBatch(firestore);

  orderedHabitIds.forEach((habitId, index) => {
    batch.update(doc(firestore, "users", userId, "habits", habitId), {
      sortOrder: index,
      _updatedAt: serverTimestamp(),
    });
  });

  await batch.commit();
}

// Stay well under Firestore's per-request limits when cleaning up records.
const RECORD_CLEANUP_BATCH_SIZE = 400;

/**
 * Finds every record document that has an entry for `habitId`. Uses a
 * field query so only the relevant days are read; falls back to scanning the
 * collection if that query is rejected (for example, a missing index).
 */
async function findRecordRefsForHabit(userId: string, habitId: string) {
  const entryPath = new FieldPath("entries", habitId);

  try {
    const snapshot = await getDocs(
      query(recordsCollection(userId), where(entryPath, "!=", null)),
    );
    return snapshot.docs.map((recordDoc) => recordDoc.ref);
  } catch (queryError) {
    console.warn(
      "[habit-store] Record query by habit failed; scanning all records instead.",
      queryError,
    );
    const snapshot = await getDocs(recordsCollection(userId));
    return snapshot.docs
      .filter((recordDoc) => {
        const entries = (recordDoc.data() as RecordsDocument).entries;
        return entries !== undefined && habitId in entries;
      })
      .map((recordDoc) => recordDoc.ref);
  }
}

/**
 * Removes the habit's entries from all record documents, then the habit
 * itself. The habit document is deleted last, so a failure part-way leaves
 * the habit in place and the delete can simply be retried.
 */
export async function deleteUserHabit(userId: string, habitId: string) {
  const firestore = getFirebaseFirestore();
  const recordRefs = await findRecordRefsForHabit(userId, habitId);

  for (
    let start = 0;
    start < recordRefs.length;
    start += RECORD_CLEANUP_BATCH_SIZE
  ) {
    const batch = writeBatch(firestore);
    recordRefs
      .slice(start, start + RECORD_CLEANUP_BATCH_SIZE)
      .forEach((recordRef) => {
        batch.update(
          recordRef,
          new FieldPath("entries", habitId),
          deleteField(),
          "_updatedAt",
          serverTimestamp(),
        );
      });
    await batch.commit();
  }

  await deleteDoc(doc(firestore, "users", userId, "habits", habitId));
}

/** Updates only the given fields, so concurrent edits to others are kept. */
export async function updateUserHabitFields(
  userId: string,
  habitId: string,
  fields: Partial<Omit<HabitDefinition, "id" | "createdAt">>,
) {
  await updateDoc(
    doc(getFirebaseFirestore(), "users", userId, "habits", habitId),
    {
      ...fields,
      _updatedAt: serverTimestamp(),
    },
  );
}

export async function saveUserHabitSlugs(
  userId: string,
  slugs: { habitId: string; slug: string }[],
) {
  const firestore = getFirebaseFirestore();
  const batch = writeBatch(firestore);

  slugs.forEach(({ habitId, slug }) => {
    batch.update(doc(firestore, "users", userId, "habits", habitId), {
      slug,
      _updatedAt: serverTimestamp(),
    });
  });

  await batch.commit();
}

export async function saveUserRecordSlots(
  userId: string,
  dateKey: string,
  habitId: string,
  slots: SlotRecordsMap,
  options?: {
    useLegacyBoolean?: boolean;
  },
) {
  const recordRef = doc(
    getFirebaseFirestore(),
    "users",
    userId,
    "records",
    dateKey,
  );

  const serializedSlots =
    options?.useLegacyBoolean && Object.keys(slots).length <= 1
      ? Boolean(Object.values(slots)[0])
      : slots;

  // One write: creates the day document if needed and replaces only this
  // habit's entry (mergeFields replaces the whole value at that path).
  await setDoc(
    recordRef,
    {
      entries: { [habitId]: serializedSlots },
      _updatedAt: serverTimestamp(),
    },
    { mergeFields: [new FieldPath("entries", habitId), "_updatedAt"] },
  );
}
