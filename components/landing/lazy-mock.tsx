"use client";

import { lazy, Suspense, useEffect, useRef, useState, type ComponentType } from "react";

/**
 * Below-the-fold mockups ship in their own chunks and mount shortly before
 * they scroll into view. The placeholder keeps roughly the final height so
 * the page does not jump.
 */
function Placeholder({ height }: { height: number }) {
  return <div className="lp-ph-box" style={{ minHeight: height }} aria-hidden="true" />;
}

function lazyMock(load: () => Promise<ComponentType>, height: number) {
  // Rendered only after mount, so the chunk never loads during prerender.
  const Mock = lazy(() => load().then((component) => ({ default: component })));

  function LazyMock() {
    const ref = useRef<HTMLDivElement>(null);
    const [isNear, setIsNear] = useState(false);

    useEffect(() => {
      const node = ref.current;
      if (!node) return;
      if (typeof IntersectionObserver === "undefined") {
        setIsNear(true);
        return;
      }
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setIsNear(true);
            observer.disconnect();
          }
        },
        { rootMargin: "800px 0px" },
      );
      observer.observe(node);
      return () => observer.disconnect();
    }, []);

    return (
      <div ref={ref}>
        {isNear ? (
          <Suspense fallback={<Placeholder height={height} />}>
            <Mock />
          </Suspense>
        ) : (
          <Placeholder height={height} />
        )}
      </div>
    );
  }

  return LazyMock;
}

export const LazyGridMock = lazyMock(
  () => import("@/components/landing/grid-mock").then((m) => m.GridMock),
  520,
);
export const LazyBuilderMock = lazyMock(
  () => import("@/components/landing/builder-mock").then((m) => m.BuilderMock),
  640,
);
export const LazyStreakMock = lazyMock(
  () => import("@/components/landing/streak-mock").then((m) => m.StreakMock),
  420,
);
export const LazyHabitPageMock = lazyMock(
  () => import("@/components/landing/habit-page-mock").then((m) => m.HabitPageMock),
  760,
);
export const LazyStatsMock = lazyMock(
  () => import("@/components/landing/stats-mock").then((m) => m.StatsMock),
  720,
);
export const LazyArchiveMock = lazyMock(
  () => import("@/components/landing/archive-mock").then((m) => m.ArchiveMock),
  420,
);
export const LazyEverywhereMock = lazyMock(
  () => import("@/components/landing/everywhere-mock").then((m) => m.EverywhereMock),
  880,
);
