"use client";

import Link from "next/link";
import { TriangleAlert } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { AuthControls } from "@/components/auth-controls";
import { useFirebaseAuth } from "@/components/firebase-auth-provider";
import { Sidebar, SidebarToggle } from "@/components/sidebar";
import { Footer } from "@/components/footer";
import { HabitForm } from "@/components/habit-form";
import { LanguageSwitcher } from "@/components/language-switcher";
import { MobileTabBar } from "@/components/mobile-tab-bar";
import { ThemeToggle } from "@/components/theme-toggle";
import { useTranslation } from "@/components/i18n-provider";
import {
  HabitStorageProvider,
  type HabitStorageSyncState,
  useHabits,
} from "@/lib/storage";
import { HabitDefinition } from "@/lib/habits";

/** Header and footer around the screens shown before the dashboard opens. */
function GateLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="pub-page flex min-h-screen flex-col">
      <header className="pub-header sticky top-0 z-40">
        <div className="lp-w flex h-14 items-center gap-3">
          <Link href="/" className="flex items-center gap-2.5">
            <img src="/logo.svg" alt="" className="h-8 w-8" />
            <span className="pub-display text-[19px] tracking-[-0.02em]">ImproTrack</span>
          </Link>
          <ThemeToggle className="ms-auto" showLabel={false} />
        </div>
      </header>
      <main className="lp-gate">{children}</main>
      <Footer />
    </div>
  );
}

/** A decorative week of check-ins above the sign-in card. */
const GATE_ROWS = [
  { color: "#6d28d9", cells: [1, 1, 0, 1, 1, 1, 0] },
  { color: "#ea580c", cells: [1, 0, 1, 1, 0, 1, 1] },
  { color: "#059669", cells: [0, 1, 1, 1, 1, 0, 1] },
];

function GatePreview() {
  return (
    <div className="lp-gate-grid" aria-hidden="true">
      {GATE_ROWS.map((row, rowIndex) =>
        row.cells.map((isOn, day) => (
          <span
            key={`${rowIndex}-${day}`}
            className={isOn ? "is-on" : ""}
            style={{ "--c": row.color, "--i": rowIndex * 7 + day } as CSSProperties}
          />
        )),
      )}
    </div>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <HabitStorageProvider>
      <AppShellContent>{children}</AppShellContent>
    </HabitStorageProvider>
  );
}

function AppShellContent({ children }: { children: React.ReactNode }) {
  const { user, isLoading: isAuthLoading } = useFirebaseAuth();
  const {
    activeHabits,
    addHabit,
    updateHabit,
    isLoading,
    bootstrapError,
    syncState,
  } = useHabits();
  const { t } = useTranslation();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState<HabitDefinition | null>(null);

  const handleAddHabit = () => {
    setEditingHabit(null);
    setSidebarOpen(false);
    setFormOpen(true);
  };

  const handleSave = async (
    data: Omit<HabitDefinition, "id" | "slug" | "createdAt" | "archived">,
  ) => {
    if (editingHabit) {
      await updateHabit(editingHabit.id, data);
      return;
    }

    await addHabit(data);
  };

  if (isAuthLoading || (user && isLoading)) {
    return (
      <GateLayout>
        <div className="lp-gate-load" role="status">
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="loading-dot" />
            <span className="loading-dot" />
            <span className="loading-dot" />
          </div>
          <p>{t("app_loading")}</p>
        </div>
      </GateLayout>
    );
  }

  if (!user) {
    return (
      <GateLayout>
        <div className="lp-gate-card">
          <GatePreview />
          <h1 className="pub-display lp-gate-title">{t("app_sign_in_title")}</h1>
          <p>{t("app_sign_in_description")}</p>
          <AuthControls variant="panel" />
        </div>
      </GateLayout>
    );
  }

  if (bootstrapError) {
    return (
      <GateLayout>
        <div className="lp-gate-card">
          <span className="lp-gate-icon" aria-hidden="true">
            <TriangleAlert size={24} />
          </span>
          <h1 className="pub-display lp-gate-title">{t("app_firestore_not_ready")}</h1>
          <p>{bootstrapError.message}</p>
          <AuthControls variant="panel" />
        </div>
      </GateLayout>
    );
  }

  return (
    <div className="dashboard-frame flex min-h-screen min-w-0">
      <a
        href="#dashboard-main"
        className="sr-only z-[120] rounded-xl bg-ink-950 px-4 py-2 text-[14px] font-semibold text-white shadow-lg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {t("skip_to_dashboard")}
      </a>

      <Sidebar
        habits={activeHabits}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        onAddHabit={handleAddHabit}
      />

      <div className="mobile-tab-shell flex min-w-0 flex-1 flex-col">
        <div className="header-bar sticky top-0 z-40 lg:hidden">
          <div className="page-shell flex h-[3.25rem] items-center sm:h-14">
            <SidebarToggle onToggle={() => setSidebarOpen(true)} />
            <span className="ml-2.5 font-display text-[15px] font-semibold text-ink-950 sm:ml-3 sm:text-[16px]">
              ImproTrack
            </span>
            <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
              <LanguageSwitcher />
              <ThemeToggle showLabel={false} />
            </div>
          </div>
        </div>

        {syncState.latestIssue ? (
          <div className="page-shell pt-3 sm:pt-4">
            <SyncStatusBanner syncState={syncState} />
          </div>
        ) : null}

        <main id="dashboard-main" className="min-w-0 flex-1">
          {children}
        </main>

        <Footer />
      </div>

      <MobileTabBar onAddHabit={handleAddHabit} />

      <HabitForm
        open={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditingHabit(null);
        }}
        onSave={handleSave}
        initial={editingHabit}
      />
    </div>
  );
}

function SyncStatusBanner({
  syncState,
}: {
  syncState: HabitStorageSyncState;
}) {
  const { t } = useTranslation();
  const issueTitle =
    syncState.latestIssue?.kind === "listener"
      ? syncState.latestIssue.source === "records"
        ? t("banner_records_sync")
        : t("banner_habits_sync")
      : t("banner_last_change");
  return (
    <div className="grid gap-2">
      {syncState.latestIssue ? (
        <div
          role="alert"
          className="rounded-[22px] border border-red-200 bg-red-50 px-4 py-3 text-red-950 shadow-[var(--shadow-card)]"
        >
          <p className="text-[13px] font-semibold">{issueTitle}</p>
          <p className="mt-1 text-[12px] leading-5 text-red-900/85">
            {syncState.latestIssue.message}
          </p>
        </div>
      ) : null}
    </div>
  );
}
