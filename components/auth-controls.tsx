"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Settings } from "lucide-react";
import { useFirebaseAuth } from "@/components/firebase-auth-provider";
import { useTranslation } from "@/components/i18n-provider";
import { getSafeImageUrl } from "@/lib/safe-image-url";

type FirebaseAuthModule = typeof import("@/lib/firebase/auth");

function importFirebaseAuth(): Promise<FirebaseAuthModule> {
  return import("@/lib/firebase/auth");
}

type AuthControlsProps = {
  variant?: "landing" | "sidebar" | "panel";
};

function getUserSummary(user: {
  displayName: string | null;
  email: string | null;
  firebaseAccountLabel?: string;
}) {
  const fallback = user.firebaseAccountLabel ?? "Firebase account";
  const primary = user.displayName ?? user.email ?? "Signed in";
  const secondary = user.email ?? fallback;
  const initial = primary.trim().charAt(0).toUpperCase() || "M";

  return { initial, primary, secondary };
}

function getErrorMessage(error: unknown, fallback: string) {
  if (error instanceof Error && error.message) {
    return error.message;
  }

  return fallback;
}

function encodeUriSafely(url: string | null) {
  if (!url) {
    return null;
  }

  try {
    return encodeURI(url);
  } catch {
    return null;
  }
}

export function AuthControls({ variant = "landing" }: AuthControlsProps) {
  const { user, isLoading } = useFirebaseAuth();
  const { t } = useTranslation();
  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);
  // Firebase Auth is not in the initial bundle. Preload it so the sign-in
  // popup opens directly from the click (popup blockers require that).
  const authModuleRef = useRef<FirebaseAuthModule | null>(null);

  useEffect(() => {
    importFirebaseAuth()
      .then((authModule) => {
        authModuleRef.current = authModule;
      })
      .catch(() => {
        // Retried on click.
      });
  }, []);
  const photoUrl = getSafeImageUrl(user?.photoURL);
  const encodedPhotoUrl = encodeUriSafely(photoUrl);

  const { initial, primary, secondary } = getUserSummary({
    displayName: user?.displayName ?? null,
    email: user?.email ?? null,
    firebaseAccountLabel: t("auth_firebase_account"),
  });

  const handleSignIn = async () => {
    setError(null);
    setIsPending(true);

    try {
      const authModule = authModuleRef.current ?? (await importFirebaseAuth());
      await authModule.signInWithGoogle();
    } catch (nextError) {
      setError(getErrorMessage(nextError, "Google sign-in failed."));
    } finally {
      setIsPending(false);
    }
  };

  const handleSignOut = async () => {
    setError(null);
    setIsPending(true);

    try {
      const authModule = authModuleRef.current ?? (await importFirebaseAuth());
      await authModule.signOutFromFirebase();
    } catch (nextError) {
      setError(getErrorMessage(nextError, "Sign-out failed."));
    } finally {
      setIsPending(false);
    }
  };

  if (variant === "sidebar") {
    return (
      <div className="rounded-2xl border border-black/[0.06] bg-white/88 px-3.5 py-3.5 shadow-[var(--shadow-card)] backdrop-blur-sm">
        {isLoading ? (
          <div className="space-y-2">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-ink-600">
              {t("auth_account")}
            </p>
            <p className="text-[13px] text-ink-700">{t("auth_checking_session")}</p>
          </div>
        ) : user ? (
          <>
            <div className="flex items-center gap-3">
              {encodedPhotoUrl ? (
                <img
                  src={encodedPhotoUrl}
                  alt={t("auth_profile_photo")}
                  className="h-10 w-10 rounded-xl border border-black/[0.08] object-cover"
                />
              ) : (
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-[#6D28D9] to-[#C026D3] text-[14px] font-semibold text-white">
                  {initial}
                </span>
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-semibold text-ink-950">
                  {primary}
                </p>
                <p className="truncate text-[12px] text-ink-600">{secondary}</p>
              </div>
              <Link
                href="/dashboard/settings"
                aria-label={t("auth_profile")}
                className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg text-ink-500 transition-colors hover:bg-black/[0.05] hover:text-ink-950"
              >
                <Settings className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
            </div>
            <div className="mt-3 flex gap-2">
              <Link
                href="/dashboard"
                className="pill-btn inline-flex min-h-10 flex-1 items-center justify-center rounded-lg bg-white px-3 py-2 text-[13px] font-semibold text-ink-950 shadow-[var(--shadow-card)] transition-all hover:bg-black/[0.02] hover:shadow-[var(--shadow-card-hover)]"
              >
                {t("auth_dashboard")}
              </Link>
              <button
                type="button"
                onClick={() => void handleSignOut()}
                disabled={isPending}
                className="pill-btn min-h-10 rounded-lg bg-linear-to-r from-[#6D28D9] to-[#C026D3] px-3 py-2 text-[13px] font-semibold text-white shadow-[0_1px_3px_rgba(109,40,217,0.4)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isPending ? t("auth_signing_out") : t("auth_sign_out")}
              </button>
            </div>
          </>
        ) : (
          <>
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-ink-600">
              {t("auth_account")}
            </p>
            <p className="mt-2 text-[13px] leading-6 text-ink-700">
              {t("auth_sync_description")}
            </p>
            <button
              type="button"
              onClick={() => void handleSignIn()}
              disabled={isPending}
              className="pill-btn mt-3 min-h-10 w-full rounded-lg bg-linear-to-r from-[#6D28D9] to-[#C026D3] px-3 py-2 text-[13px] font-semibold text-white shadow-[0_1px_3px_rgba(109,40,217,0.4)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isPending ? t("auth_signing_in") : t("auth_continue_google")}
            </button>
          </>
        )}
        {error ? (
          <p className="mt-2 text-[12px] leading-5 text-red-700">{error}</p>
        ) : null}
      </div>
    );
  }

  if (variant === "panel") {
    return (
      <div className="flex flex-col items-center gap-3">
        {isLoading ? (
          <p className="text-[14px] text-ink-700">{t("auth_checking_session")}</p>
        ) : user ? (
          <>
            <p className="text-[14px] text-ink-700">
              {t("auth_signed_in_as", { name: primary })}
            </p>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Link
                href="/dashboard"
                className="pill-btn inline-flex min-h-11 items-center justify-center rounded-xl bg-linear-to-r from-[#6D28D9] to-[#C026D3] px-5 py-3 text-[15px] font-semibold text-white shadow-[0_8px_28px_rgba(109,40,217,0.45)]"
              >
                {t("auth_open_dashboard")}
              </Link>
              <button
                type="button"
                onClick={() => void handleSignOut()}
                disabled={isPending}
                className="pill-btn min-h-11 rounded-xl border border-black/[0.06] bg-white/88 px-5 py-3 text-[15px] font-semibold text-ink-950 shadow-[var(--shadow-card)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isPending ? t("auth_signing_out") : t("auth_sign_out")}
              </button>
            </div>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => void handleSignIn()}
              disabled={isPending}
              className="pill-btn inline-flex min-h-11 items-center justify-center rounded-xl bg-linear-to-r from-[#6D28D9] to-[#C026D3] px-5 py-3 text-[15px] font-semibold text-white shadow-[0_8px_28px_rgba(109,40,217,0.45)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isPending ? t("auth_signing_in") : t("auth_continue_google")}
            </button>
            <Link
              href="/"
              className="pill-btn inline-flex min-h-11 items-center justify-center rounded-xl border border-black/[0.06] bg-white/88 px-5 py-3 text-[15px] font-semibold text-ink-950 shadow-[var(--shadow-card)]"
            >
              {t("auth_back_home")}
            </Link>
          </>
        )}
        {error ? (
          <p className="text-[12px] leading-5 text-red-700">{error}</p>
        ) : null}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-end gap-1.5 sm:items-stretch">
      <div className="flex items-center gap-2">
        {isLoading ? (
          <span className="hidden rounded-lg border border-black/[0.06] bg-white/70 px-3 py-2 text-[13px] font-semibold text-ink-600 shadow-[var(--shadow-card)] sm:inline-flex">
            {t("auth_checking_session")}
          </span>
        ) : user ? (
          <>
            <div className="hidden items-center gap-3 rounded-lg border border-black/[0.06] bg-white/75 px-3 py-2 shadow-[var(--shadow-card)] sm:flex">
              {encodedPhotoUrl ? (
                <img
                  src={encodedPhotoUrl}
                  alt={t("auth_profile_photo")}
                  className="h-8 w-8 rounded-lg object-cover border border-black/[0.08]"
                />
              ) : (
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-[#6D28D9] to-[#C026D3] text-[12px] font-semibold text-white">
                  {initial}
                </span>
              )}
              <div className="max-w-[180px] leading-tight">
                <p className="truncate text-[12px] font-semibold text-ink-950">
                  {primary}
                </p>
                <p className="truncate text-[11px] text-ink-600">{secondary}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => void handleSignOut()}
              disabled={isPending}
              className="pill-btn hidden rounded-lg px-3 py-2 text-[13px] font-semibold text-ink-950 sm:inline-flex disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isPending ? t("auth_signing_out") : t("auth_sign_out")}
            </button>
            <Link
              href="/dashboard"
              className="pill-btn inline-flex items-center rounded-lg border border-black/[0.06] bg-white/78 px-4 py-2 text-[13px] font-semibold text-ink-950 shadow-[var(--shadow-card)] backdrop-blur-sm hover:bg-white hover:shadow-[var(--shadow-card-hover)] sm:hidden"
            >
              {t("auth_dashboard")}
            </Link>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => void handleSignIn()}
              disabled={isPending}
              className="pill-btn inline-flex rounded-lg border border-black/[0.06] bg-white/70 px-3 py-2 text-[13px] font-semibold text-ink-950 shadow-[var(--shadow-card)] disabled:cursor-not-allowed disabled:opacity-60 sm:hidden"
            >
              {isPending ? t("auth_signing_in") : t("auth_sign_in_short")}
            </button>
            <button
              type="button"
              onClick={() => void handleSignIn()}
              disabled={isPending}
              className="pill-btn hidden rounded-lg border border-black/[0.06] bg-white/70 px-3 py-2 text-[13px] font-semibold text-ink-950 shadow-[var(--shadow-card)] sm:inline-flex disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isPending ? t("auth_signing_in") : t("auth_sign_in_google")}
            </button>
          </>
        )}
        <Link
          href="/dashboard"
          className="pill-btn hidden items-center rounded-lg border border-black/[0.06] bg-white/78 px-4 py-2 text-[13px] font-semibold text-ink-950 shadow-[var(--shadow-card)] backdrop-blur-sm hover:bg-white hover:shadow-[var(--shadow-card-hover)] sm:inline-flex"
        >
          {t("auth_dashboard")}
        </Link>
      </div>
      {error ? (
        <p className="max-w-[12rem] text-right text-[12px] leading-5 text-red-700 sm:max-w-none">
          {error}
        </p>
      ) : null}
    </div>
  );
}
