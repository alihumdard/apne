"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import { ApiError } from "@/lib/api/errors";
import {
  authService,
  type ActivateBody,
  type LoginBody,
  type RegisterBody,
} from "@/services/auth";
import { setStoredToken } from "@/lib/api/token";
import { useSession, type Session } from "@/features/auth/session-provider";
import type { AuthUser } from "@/services/auth";
import { ROLE_HOME } from "@/config/roles";

/** Maps the API's account to the session the interface already holds. */
function toSession(user: AuthUser): Session {
  return {
    userId: user.userId,
    nom: user.nom,
    prenom: user.prenom,
    role: user.role,
    regionCode: user.regionCode,
    bureau: user.bureau,
    publicId: user.publicId,
  };
}

/**
 * Sign in.
 *
 * On success the token is stored for subsequent calls, the session is
 * adopted, and the cache is cleared: it may hold rows fetched under another
 * account, which this one may not be entitled to see.
 */
export function useLogin() {
  const { setSession } = useSession();

  return useMutation({
    mutationFn: (body: LoginBody) => authService.login(body),
    onSuccess: ({ data }) => {
      setStoredToken(data.token);
      setSession(toSession(data.user));
      // A full navigation rather than router.replace: adopting the session
      // re-renders through an external store and clears the query cache in
      // the same tick, and a pending client navigation does not survive it.
      window.location.assign(afterLogin(data.user.role));
    },
  });
}

/**
 * Where signing in lands.
 *
 * The page that sent the visitor here, when one did — someone who
 * pressed "Postuler" on an offer wants that offer back, not a
 * dashboard and the job of finding it again. Otherwise the home of
 * their role.
 *
 * Only a path within this site is followed, so the parameter cannot be
 * used to bounce someone to another host.
 */
function afterLogin(role: string): string {
  const fallback = ROLE_HOME[role as keyof typeof ROLE_HOME] ?? "/";

  if (typeof window === "undefined") return fallback;

  const next = new URLSearchParams(window.location.search).get("suivant");

  return next && next.startsWith("/") && !next.startsWith("//")
    ? next
    : fallback;
}

/** Sign out: drop the token, clear the cache, return to the public site. */
export function useLogout() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: () => authService.logout(),
    // Even a failed call must end the local session: the user asked to
    // leave, and a stale token is worse than an unrevoked one.
    onSettled: () => {
      setStoredToken(null);
      queryClient.clear();
      router.push("/");
    },
  });
}

/** Registration. The account awaits validation, so there is no session. */
export function useRegister() {
  return useMutation({
    mutationFn: (body: RegisterBody) => authService.register(body),
  });
}

/** Activation. Spends the code and signs the user in. */
export function useActivate() {
  const { setSession } = useSession();

  return useMutation({
    mutationFn: (body: ActivateBody) => authService.activate(body),
    onSuccess: ({ data }) => {
      setStoredToken(data.token);
      setSession(toSession(data.user));
      // A full navigation rather than router.replace: adopting the session
      // re-renders through an external store and clears the query cache in
      // the same tick, and a pending client navigation does not survive it.
      window.location.assign(ROLE_HOME[data.user.role] ?? "/");
    },
  });
}

/**
 * Turns a failed mutation into something a form can show.
 *
 * A 422 carries per-field messages, which belong on the fields themselves;
 * anything else gets one message above the form.
 */
export function formErrors(error: unknown): {
  fields: Record<string, string>;
  message: string | null;
} {
  if (error instanceof ApiError) {
    const fields = Object.fromEntries(
      Object.entries(error.errors ?? {}).map(([key, messages]) => [
        key,
        messages[0] ?? "",
      ]),
    );

    return { fields, message: Object.keys(fields).length ? null : error.message };
  }

  return { fields: {}, message: "Une erreur est survenue. Veuillez réessayer." };
}
