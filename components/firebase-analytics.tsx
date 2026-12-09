"use client";

import { useEffect } from "react";
import {
  getFirebaseMeasurementId,
  hasFirebaseClientConfig,
} from "@/lib/firebase/config";

export function FirebaseAnalytics() {
  useEffect(() => {
    let isMounted = true;

    async function enableAnalytics() {
      if (!hasFirebaseClientConfig() || !getFirebaseMeasurementId()) {
        return;
      }

      try {
        const [{ getAnalytics, isSupported }, { getFirebaseApp }] =
          await Promise.all([
            import("firebase/analytics"),
            import("@/lib/firebase/client"),
          ]);
        const supported = await isSupported();

        if (!supported || !isMounted) {
          return;
        }

        getAnalytics(getFirebaseApp());
      } catch {
        return;
      }
    }

    void enableAnalytics();

    return () => {
      isMounted = false;
    };
  }, []);

  return null;
}
