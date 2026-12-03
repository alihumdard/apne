/**
 * The bearer token, held where the session is.
 *
 * localStorage rather than a cookie, for the same reason the session itself
 * is: a cookie read cannot be prerendered, and the public zone is. Reads are
 * guarded because storage throws in a private window.
 */
const KEY = "anpe.token";

export function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;

  try {
    return window.localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

export function setStoredToken(token: string | null): void {
  if (typeof window === "undefined") return;

  try {
    if (token === null) {
      window.localStorage.removeItem(KEY);
    } else {
      window.localStorage.setItem(KEY, token);
    }
  } catch {
    // A private window refuses to store; the session simply lasts the page.
  }
}
