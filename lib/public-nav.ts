import type { Translations } from "@/lib/i18n";

export type PublicNavLink = {
  href: string;
  label: string;
};

/** Home-page sections linked from the public header on every public page. */
export const PUBLIC_SECTION_LINKS: { id: string; labelKey: keyof Translations }[] = [
  { id: "grid", labelKey: "public_nav_grid" },
  { id: "habits", labelKey: "public_nav_habits" },
  { id: "streaks", labelKey: "public_nav_streaks" },
  { id: "stats", labelKey: "public_nav_stats" },
  { id: "archive", labelKey: "public_nav_archive" },
  { id: "everywhere", labelKey: "public_nav_everywhere" },
  { id: "faq", labelKey: "public_nav_faq" },
];
