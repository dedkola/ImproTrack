export type PublicNavLink = {
  href: string;
  label: string;
};

/** Main nav for the public marketing and SEO pages. */
export const PUBLIC_NAV_LINKS: PublicNavLink[] = [
  { href: "/features", label: "Features" },
  { href: "/compare", label: "Compare" },
  { href: "/about", label: "About" },
  { href: "/habit-tracker", label: "Habit tracker" },
];
