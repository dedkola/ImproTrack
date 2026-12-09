"use client";

import { Archive, ArchiveRestore, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLandingCopy } from "@/components/landing/landing-copy-provider";
import { useDemo } from "@/components/landing/landing-demo-provider";
import type { DemoHabitId } from "@/components/landing/landing-demo";
import { HabitBadge, useDemoText } from "@/components/landing/demo-ui";
import { fmt } from "@/lib/landing-copy";
import { totalCompletedAllTime } from "@/lib/stats";

type Toast = { message: string; undoId?: DemoHabitId } | null;

const TOAST_MS = 6000;

/** Section 6: archive, undo, restore and permanent delete. */
export function ArchiveMock() {
  const copy = useLandingCopy();
  const text = useDemoText();
  const { active, archived, records, archive, restore, remove } = useDemo();
  const [askId, setAskId] = useState<DemoHabitId | null>(null);
  const [toast, setToast] = useState<Toast>(null);
  const [isFlashing, setIsFlashing] = useState(false);
  const archiveBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), TOAST_MS);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!isFlashing) return;
    const timer = window.setTimeout(() => setIsFlashing(false), 1300);
    return () => window.clearTimeout(timer);
  }, [isFlashing]);

  const completed = (id: DemoHabitId) => {
    const habit = [...active, ...archived].find((entry) => entry.id === id);
    return habit ? totalCompletedAllTime(records, habit.id, habit.timeSlots) : 0;
  };

  const openArchive = () => {
    setToast(null);
    archiveBoxRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    setIsFlashing(true);
  };

  return (
    <>
      <div className="lp-arch">
        <div className="lp-win">
          <div className="lp-bar">
            <span>{copy.archive.active}</span>
            <span className="lp-sp" />
            <span className="lp-pill">{fmt(copy.archive.activeCount, { n: active.length })}</span>
          </div>
          <ul className="lp-alist">
            {active.length === 0 ? (
              <li className="lp-alist-empty">{copy.archive.emptyActive}</li>
            ) : null}
            {active.map((habit) => (
              <li key={habit.id}>
                <HabitBadge habit={habit} />
                <div className="lp-tx">
                  <b>{text.name(habit)}</b>
                  <span>{fmt(copy.archive.completedDays, { n: completed(habit.id) })}</span>
                </div>
                <button
                  type="button"
                  className="lp-btn lp-btn-o lp-btn-sm"
                  onClick={() => {
                    archive(habit.id);
                    setToast({
                      message: fmt(copy.archive.toastArchived, { name: text.name(habit) }),
                      undoId: habit.id,
                    });
                  }}
                >
                  <Archive size={16} aria-hidden="true" />
                  {copy.archive.archiveBtn}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className={`lp-win${isFlashing ? " is-flash" : ""}`} ref={archiveBoxRef}>
          <div className="lp-bar">
            <span>{copy.archive.archiveTitle}</span>
          </div>
          <ul className="lp-alist">
            {archived.length === 0 ? (
              <li className="lp-alist-empty">{copy.archive.emptyArchive}</li>
            ) : null}
            {archived.map((habit) => {
              const name = text.name(habit);
              const count = completed(habit.id);

              if (askId === habit.id) {
                return (
                  <li key={habit.id} className="is-ask">
                    <HabitBadge habit={habit} />
                    <div className="lp-tx">
                      <b>{fmt(copy.archive.askTitle, { name })}</b>
                      <span>{fmt(copy.archive.askBody, { n: count })}</span>
                    </div>
                    <button
                      type="button"
                      className="lp-btn lp-btn-o lp-btn-sm"
                      onClick={() => setAskId(null)}
                    >
                      {copy.archive.cancel}
                    </button>
                    <button
                      type="button"
                      className="lp-btn lp-btn-danger lp-btn-sm"
                      onClick={() => {
                        remove(habit.id);
                        setAskId(null);
                        setToast({ message: copy.archive.toastDeleted });
                      }}
                    >
                      {copy.archive.delete}
                    </button>
                  </li>
                );
              }

              return (
                <li key={habit.id}>
                  <HabitBadge habit={habit} />
                  <div className="lp-tx">
                    <b>{name}</b>
                    <span>{fmt(copy.archive.kept, { n: count })}</span>
                  </div>
                  <button
                    type="button"
                    className="lp-btn lp-btn-o lp-btn-sm"
                    onClick={() => {
                      restore(habit.id);
                      setToast({ message: copy.archive.toastRestored });
                    }}
                  >
                    <ArchiveRestore size={16} aria-hidden="true" />
                    {copy.archive.restore}
                  </button>
                  <button
                    type="button"
                    className="lp-ib"
                    aria-label={fmt(copy.archive.deleteAria, { name })}
                    onClick={() => setAskId(habit.id)}
                  >
                    <Trash2 size={16} aria-hidden="true" />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className={`lp-toast${toast ? " is-show" : ""}`} role="status" aria-live="polite">
        {toast ? (
          <>
            <span>{toast.message}</span>
            {toast.undoId ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    if (toast.undoId) restore(toast.undoId);
                    setToast(null);
                  }}
                >
                  {copy.archive.toastUndo}
                </button>
                <button type="button" onClick={openArchive}>
                  {copy.archive.toastOpen}
                </button>
              </>
            ) : null}
          </>
        ) : null}
      </div>
    </>
  );
}
