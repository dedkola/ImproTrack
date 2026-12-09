import assert from "node:assert/strict";
import nextConfig from "../next.config";
import {
  SEO_PAGES,
  SEO_PAGE_LAST_MODIFIED,
  type SeoPage,
} from "../lib/seo-pages";
import { getSafeImageUrl } from "../lib/safe-image-url";
import { normalizeSiteUrl } from "../lib/site-url";
import {
  getHabitHref,
  isBrokenSlug,
  makeUniqueSlug,
  safeDecodeURIComponent,
  slugify,
} from "../lib/habits";
import { getSlotBreakdown, getWeekdayPerformance } from "../lib/stats";

function checkHabitSlugs() {
  assert.equal(slugify("Morning Run!"), "morning-run");
  assert.equal(slugify("Бег утром"), "бег-утром", "Cyrillic names keep letters");
  assert.equal(slugify("读书"), "读书", "CJK names keep characters");
  assert.equal(slugify("हिन्दी पढ़ना"), "हिन्दी-पढ़ना", "Combining marks are kept");
  assert.equal(slugify("🔥🔥"), "habit", "Symbol-only names fall back");
  assert.equal(
    makeUniqueSlug("run", (slug) => ["run", "run-2"].includes(slug)),
    "run-3",
  );
  assert.ok(isBrokenSlug(""), "Empty slugs are broken");
  assert.ok(isBrokenSlug("-2"), "Suffix-only slugs are broken");
  assert.ok(!isBrokenSlug("бег"), "Unicode slugs are valid");
  assert.equal(getHabitHref("бег"), "/dashboard/habits/%D0%B1%D0%B5%D0%B3");
  assert.equal(safeDecodeURIComponent("%D0%B1%D0%B5%D0%B3"), "бег");
  assert.equal(safeDecodeURIComponent("%E0%A4%A"), "%E0%A4%A");
}

function checkStatsDenominators() {
  // Habit created Mon 2026-03-02; only one record (Wed, done). Today is
  // Sun 2026-03-08, so the habit has been tracked for 7 days, 1 completed.
  const records = { h: { "2026-03-04": { default: true } } };
  const weekdays = getWeekdayPerformance(
    records,
    "h",
    "2026-03-02T09:00:00",
    "2026-03-08",
  );
  assert.equal(
    weekdays.reduce((sum, day) => sum + day.total, 0),
    7,
    "Weekday totals count every tracked calendar day",
  );
  assert.equal(weekdays[3].rate, 100, "Wednesday was completed");
  assert.equal(weekdays[1].rate, 0, "Untouched Monday counts as missed");

  const slots = getSlotBreakdown(
    { h: { "2026-03-02": { morning: true } } },
    "h",
    "2026-03-02T09:00:00",
    "2026-03-03",
    ["Morning", "Evening"],
  );
  assert.deepEqual(
    slots.map((slot) => [slot.slot, slot.completed, slot.total]),
    [
      ["Morning", 1, 2],
      ["Evening", 0, 2],
    ],
    "Slot lookup is case-insensitive and uses all tracked days",
  );
}

function assertUnique<T>(items: T[], label: string) {
  assert.equal(
    new Set(items).size,
    items.length,
    `${label} should not contain duplicates`,
  );
}

function assertSeoPage(page: SeoPage) {
  assert.ok(page.path.startsWith("/"), `${page.slug} path should be absolute`);
  assert.ok(page.metaTitle.length > 0, `${page.slug} should have a meta title`);
  assert.ok(
    page.metaDescription.length > 0,
    `${page.slug} should have a meta description`,
  );
  assert.equal(
    page.lastModified,
    SEO_PAGE_LAST_MODIFIED,
    `${page.slug} lastModified should stay in sync with the shared SEO timestamp`,
  );
}

function run() {
  assert.ok(SEO_PAGES.length > 0, "SEO pages should be defined");
  assertUnique(
    SEO_PAGES.map((page) => page.slug),
    "SEO page slugs",
  );
  assertUnique(
    SEO_PAGES.map((page) => page.path),
    "SEO page paths",
  );
  SEO_PAGES.forEach(assertSeoPage);

  assert.equal(
    normalizeSiteUrl(" improtrack.app "),
    "https://improtrack.app",
    "Protocol-less site URLs should normalize to HTTPS origins",
  );
  assert.equal(
    normalizeSiteUrl("https://improtrack.app/path?q=1"),
    "https://improtrack.app",
    "Site URL normalization should strip paths and queries",
  );
  assert.equal(
    normalizeSiteUrl(""),
    "http://localhost:3000",
    "Empty site URLs should fall back to localhost",
  );
  assert.equal(
    getSafeImageUrl("https://example.com/avatar.png"),
    "https://example.com/avatar.png",
    "HTTPS avatar URLs should be allowed",
  );
  assert.equal(
    getSafeImageUrl("blob:https://improtrack.app/example"),
    "blob:https://improtrack.app/example",
    "Blob preview URLs should be allowed",
  );
  assert.equal(
    getSafeImageUrl("javascript:alert(1)"),
    null,
    "Unsafe avatar URL schemes should be rejected",
  );
  assert.equal(
    getSafeImageUrl("http://example.com/avatar.png"),
    null,
    "Non-HTTPS remote avatar URLs should be rejected",
  );

  assert.ok(
    nextConfig.allowedDevOrigins?.includes("localhost"),
    "Next allowedDevOrigins should include localhost",
  );
  assert.ok(
    nextConfig.allowedDevOrigins?.includes("127.0.0.1"),
    "Next allowedDevOrigins should include 127.0.0.1",
  );

  checkHabitSlugs();
  checkStatsDenominators();

  process.stdout.write("Smoke checks passed.\n");
}

run();
