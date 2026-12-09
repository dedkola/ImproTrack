"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { User } from "firebase/auth";
import { hasFirebaseClientConfig } from "@/lib/firebase/config";

export type FirebaseAuthUser = Pick<
  User,
  "uid" | "displayName" | "email" | "photoURL" | "providerData"
>;

export type FirebaseAuthContextValue = {
  isLoading: boolean;
  user: FirebaseAuthUser | null;
};

const FirebaseAuthContext = createContext<FirebaseAuthContextValue | undefined>(
  undefined,
);

export function FirebaseAuthProvider({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!hasFirebaseClientConfig()) {
      setIsLoading(false);
      return;
    }

    let isMounted = true;
    let unsubscribe: (() => void) | undefined;

    // The Auth SDK is loaded after hydration so it stays out of the initial
    // bundle of every page (public pages only need it for the header button).
    async function subscribe() {
      const [{ onIdTokenChanged }, { getFirebaseAuth }] = await Promise.all([
        import("firebase/auth"),
        import("@/lib/firebase/auth"),
      ]);

      if (!isMounted) return;

      unsubscribe = onIdTokenChanged(getFirebaseAuth(), async (nextUser) => {
        try {
          if (nextUser) {
            await nextUser.getIdToken();
          }

          if (!isMounted) {
            return;
          }

          setUser(nextUser);
        } catch {
          if (!isMounted) {
            return;
          }

          setUser(null);
        } finally {
          if (isMounted) {
            setIsLoading(false);
          }
        }
      });
    }

    subscribe().catch((error: unknown) => {
      console.error("[auth] Failed to load Firebase Auth.", error);
      if (isMounted) {
        setIsLoading(false);
      }
    });

    return () => {
      isMounted = false;
      unsubscribe?.();
    };
  }, []);

  return (
    <FirebaseAuthContext.Provider value={{ isLoading, user }}>
      {children}
    </FirebaseAuthContext.Provider>
  );
}

export function useFirebaseAuth() {
  const context = useContext(FirebaseAuthContext);

  if (!context) {
    throw new Error(
      "useFirebaseAuth must be used within FirebaseAuthProvider.",
    );
  }

  return context;
}
