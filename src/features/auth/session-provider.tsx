"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import type { RegionCode, Role } from "@/config/roles";

/**
 * Prototype session.
 *
 * Deliberately stored in localStorage rather than a cookie: a cookie read
 * cannot be prerendered under Cache Components, which would force the public
 * zone out of the static shell. Replacing this with Sanctum later means
 * changing only this file.
 */
export type Session = {
  userId: string;
  nom: string;
  prenom: string;
  role: Role;
  /** null = national scope (administrator, national director). */
  regionCode: RegionCode | null;
  bureau: string | null;
  /** Public identifier, e.g. ANPE-NE-2026-000123 or EMP-NE-2026-000045. */
  publicId: string | null;
};

export const DEFAULT_SESSION: Session = {
  userId: "usr-001",
  nom: "Soumana",
  prenom: "Ibrahim",
  role: "administrateur",
  regionCode: null,
  bureau: "Administration centrale",
  publicId: null,
};

const STORAGE_KEY = "anpe.devSession";

/**
 * Minimal external store over localStorage.
 *
 * `useSyncExternalStore` is the supported way to read client-only state during
 * render: the server snapshot is the default session, the client snapshot is
 * whatever is stored, and React handles the hydration difference. Reading in an
 * effect and calling setState would cause a cascading render instead.
 */
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Keep other tabs in step.
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function emit() {
  for (const listener of listeners) listener();
}

/** Cached so repeated reads return a stable reference. */
let cachedRaw: string | null = null;
let cachedSession: Session = DEFAULT_SESSION;

function getClientSnapshot(): Session {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    // Private mode or blocked storage — fall back to the default session.
  }
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    try {
      cachedSession = raw ? (JSON.parse(raw) as Session) : DEFAULT_SESSION;
    } catch {
      cachedSession = DEFAULT_SESSION;
    }
  }
  return cachedSession;
}

const getServerSnapshot = (): Session => DEFAULT_SESSION;

type SessionContextValue = {
  session: Session;
  setSession: (session: Session) => void;
  /** False during the server render and first paint. */
  isHydrated: boolean;
};

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({
  children,
  onSessionChange,
}: {
  children: ReactNode;
  /** Called after a change so callers can clear cached, role-scoped data. */
  onSessionChange?: (session: Session) => void;
}) {
  const session = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );
  const isHydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  const setSession = useCallback(
    (next: Session) => {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Non-fatal: fall through so the in-memory snapshot still updates.
        cachedRaw = JSON.stringify(next);
        cachedSession = next;
      }
      emit();
      onSessionChange?.(next);
    },
    [onSessionChange],
  );

  const value = useMemo(
    () => ({ session, setSession, isHydrated }),
    [session, setSession, isHydrated],
  );

  return (
    <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
  );
}

export function useSession() {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error("useSession doit être utilisé dans un SessionProvider.");
  }
  return context;
}
