"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PublicPageShell } from "@/components/public-page-shell";
import { useTranslation } from "@/components/i18n-provider";

export function OfflineFallbackPage() {
  const { t } = useTranslation();
  const offlineNotes = [
    t("offline_note_1"),
    t("offline_note_2"),
    t("offline_note_3"),
  ];

  return (
    <PublicPageShell>
      <section className="lp-hero lp-offline" aria-labelledby="lp-offline-title">
        <div className="lp-w">
          <div className="lp-num">{t("offline_label")}</div>
          <h1 id="lp-offline-title" className="pub-display lp-h1 lp-h1-seo">
            {t("offline_title")}
          </h1>
          <p className="lp-lead lp-legal-intro">{t("offline_desc")}</p>

          <ul className="lp-checks lp-offline-notes">
            {offlineNotes.map((note) => (
              <li key={note}>
                <Check size={16} strokeWidth={2.6} aria-hidden="true" />
                <span>{note}</span>
              </li>
            ))}
          </ul>

          <div className="lp-ctas">
            <Link href="/dashboard" className="lp-btn lp-btn-p">
              {t("home_open_dashboard")}
              <ArrowRight size={18} className="rtl:rotate-180" aria-hidden="true" />
            </Link>
            <Link href="/" className="lp-btn lp-btn-o">
              {t("auth_back_home")}
            </Link>
          </div>
        </div>
      </section>
    </PublicPageShell>
  );
}
