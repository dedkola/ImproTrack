export type HabitTone = {
  surface: string;
  accent: string;
  fill: string;
  softFill: string;
  badge: string;
  hex?: string;
};

export const HABIT_ICON_NAMES = [
  "Footprints",
  "Dumbbell",
  "BookOpen",
  "BookMarked",
  "Pill",
  "Heart",
  "Target",
  "Pencil",
  "Droplet",
  "LeafyGreen",
  "Moon",
  "Brain",
  "Music",
  "Leaf",
  "Flame",
  "Activity",
  "Bike",
  "Coffee",
  "Sun",
  "Apple",
  "Timer",
  "Bed",
  "Smile",
  "Wind",
  "Salad",
  "Palette",
  "Waves",
] as const;

export type HabitIconName = (typeof HABIT_ICON_NAMES)[number];

export type HabitDefinition = {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: string;
  unitLabel: string;
  goalLabel?: string;
  frequencyPerDay: number;
  timeSlots: string[];
  archived: boolean;
  createdAt: string;
  sortOrder?: number;
  tone: HabitTone;
  isRewardable?: boolean;
};

const DEFAULT_TIME_SLOT_NAMES = [
  "Morning",
  "Midday",
  "Afternoon",
  "Evening",
  "Night",
  "Late night",
];

export function getNormalizedFrequency(
  frequencyPerDay: number,
  timeSlots: string[] = ["default"],
) {
  const meaningfulSlotCount = timeSlots.filter(
    (slot) => slot.trim() && slot !== "default",
  ).length;

  return Math.max(1, frequencyPerDay, meaningfulSlotCount);
}

export function normalizeTimeSlots(
  frequencyPerDay: number,
  timeSlots: string[] = ["default"],
) {
  if (frequencyPerDay <= 1) return ["default"];

  const seen = new Set<string>();

  return Array.from({ length: frequencyPerDay }, (_, index) => {
    const rawSlot = timeSlots[index]?.trim();
    const fallback = DEFAULT_TIME_SLOT_NAMES[index] ?? `Check-in ${index + 1}`;
    const baseLabel = rawSlot && rawSlot !== "default" ? rawSlot : fallback;
    let label = baseLabel;
    let counter = 2;

    while (seen.has(label.toLowerCase())) {
      label = `${baseLabel} ${counter}`;
      counter += 1;
    }

    seen.add(label.toLowerCase());
    return label;
  });
}

const WHITE_SURFACE = "from-white via-white to-white";

export const TONE_PRESETS: { label: string; tone: HabitTone }[] = [
  {
    label: "Sky",
    tone: {
      surface: WHITE_SURFACE,
      accent: "text-sky-800",
      fill: "bg-sky-600",
      softFill: "bg-sky-100 text-sky-800",
      badge: "ring-sky-200",
    },
  },
  {
    label: "Emerald",
    tone: {
      surface: WHITE_SURFACE,
      accent: "text-emerald-800",
      fill: "bg-emerald-600",
      softFill: "bg-emerald-100 text-emerald-800",
      badge: "ring-emerald-200",
    },
  },
  {
    label: "Violet",
    tone: {
      surface: WHITE_SURFACE,
      accent: "text-violet-800",
      fill: "bg-violet-600",
      softFill: "bg-violet-100 text-violet-800",
      badge: "ring-violet-200",
    },
  },
  {
    label: "Amber",
    tone: {
      surface: WHITE_SURFACE,
      accent: "text-amber-800",
      fill: "bg-amber-600",
      softFill: "bg-amber-100 text-amber-800",
      badge: "ring-amber-200",
    },
  },
  {
    label: "Rose",
    tone: {
      surface: WHITE_SURFACE,
      accent: "text-rose-800",
      fill: "bg-rose-600",
      softFill: "bg-rose-100 text-rose-800",
      badge: "ring-rose-200",
    },
  },
  {
    label: "Teal",
    tone: {
      surface: WHITE_SURFACE,
      accent: "text-teal-800",
      fill: "bg-teal-600",
      softFill: "bg-teal-100 text-teal-800",
      badge: "ring-teal-200",
    },
  },
  {
    label: "Indigo",
    tone: {
      surface: WHITE_SURFACE,
      accent: "text-indigo-800",
      fill: "bg-indigo-600",
      softFill: "bg-indigo-100 text-indigo-800",
      badge: "ring-indigo-200",
    },
  },
  {
    label: "Slate",
    tone: {
      surface: WHITE_SURFACE,
      accent: "text-slate-800",
      fill: "bg-slate-600",
      softFill: "bg-slate-100 text-slate-800",
      badge: "ring-slate-200",
    },
  },
];

export const DEFAULT_HABITS: HabitDefinition[] = [
  {
    id: "steps",
    slug: "ten-thousand-steps",
    name: "10,000 steps",
    description: "Daily movement target with an easy visual pulse.",
    icon: "Footprints",
    unitLabel: "days hit",
    frequencyPerDay: 1,
    timeSlots: ["default"],
    archived: false,
    createdAt: "2025-01-01T00:00:00.000Z",
    tone: TONE_PRESETS[0].tone,
  },
  {
    id: "exercise",
    slug: "exercise",
    name: "Exercise",
    description: "A short workout, walk, or stretching session.",
    icon: "Dumbbell",
    unitLabel: "sessions",
    frequencyPerDay: 1,
    timeSlots: ["default"],
    archived: false,
    createdAt: "2025-01-01T00:00:00.000Z",
    tone: TONE_PRESETS[1].tone,
  },
  {
    id: "english",
    slug: "studying-english",
    name: "Studying English",
    description:
      "Focused language practice with lessons, reading, or speaking.",
    icon: "BookOpen",
    unitLabel: "study days",
    frequencyPerDay: 1,
    timeSlots: ["default"],
    archived: false,
    createdAt: "2025-01-01T00:00:00.000Z",
    tone: TONE_PRESETS[2].tone,
  },
  {
    id: "reading",
    slug: "reading",
    name: "Reading",
    description: "Quiet reading time for focus and recovery.",
    icon: "BookMarked",
    unitLabel: "reading days",
    frequencyPerDay: 1,
    timeSlots: ["default"],
    archived: false,
    createdAt: "2025-01-01T00:00:00.000Z",
    tone: TONE_PRESETS[3].tone,
  },
];

export function normalizeSlotKey(slotName: string): string {
  return slotName.trim().toLowerCase();
}

const FALLBACK_SLUG = "habit";

/**
 * Builds a URL slug from a habit name. Letters, combining marks and digits
 * from any script are kept ("Бег утром" -> "бег-утром"), so non-Latin names never produce an
 * empty slug. Names without letters or digits fall back to "habit".
 */
export function slugify(name: string): string {
  const slug = name
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");

  return slug || FALLBACK_SLUG;
}

/**
 * Returns `baseSlug`, or `baseSlug-2`, `baseSlug-3`, ... — the first one
 * `isTaken` rejects.
 */
export function makeUniqueSlug(
  baseSlug: string,
  isTaken: (slug: string) => boolean,
): string {
  let slug = baseSlug;
  let counter = 2;

  while (isTaken(slug)) {
    slug = `${baseSlug}-${counter}`;
    counter += 1;
  }

  return slug;
}

/**
 * Slugs created by the old ASCII-only slugify for non-Latin names were empty
 * ("") or suffix-only ("-2"). A valid slug never starts with "-".
 */
export function isBrokenSlug(slug: string | undefined): boolean {
  return !slug || slug.startsWith("-");
}

export function getHabitHref(slug: string): string {
  return `/dashboard/habits/${encodeURIComponent(slug)}`;
}

/** Decodes a URL path segment; returns the input unchanged if it is malformed. */
export function safeDecodeURIComponent(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}
