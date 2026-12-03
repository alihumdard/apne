import { ApiError } from "@/lib/api/errors";
import { toQueryString, type ListParams } from "@/lib/api/types";
import { mockRequest } from "@/mocks/router";
import { getStoredToken } from "@/lib/api/token";

/**
 * The only module that knows how bytes are obtained.
 *
 * Today every call resolves against the in-process mock router. Point
 * NEXT_PUBLIC_API_MODE at "live" and set NEXT_PUBLIC_API_URL, and the same
 * calls hit Laravel instead — nothing above this file changes, because the
 * mock handlers answer the same paths with the same envelope.
 */
const USE_MOCKS = process.env.NEXT_PUBLIC_API_MODE !== "live";
const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "/api/v1";

type Method = "GET" | "POST" | "PATCH" | "DELETE";

async function request<T>(
  method: Method,
  path: string,
  options: { params?: ListParams; body?: unknown } = {},
): Promise<T> {
  if (USE_MOCKS) {
    return mockRequest<T>(method, path, options.params, options.body);
  }

  const token = getStoredToken();

  const response = await fetch(`${BASE_URL}${path}${toQueryString(options.params)}`, {
    method,
    headers: {
      Accept: "application/json",
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      // The API answers 401 without it; a public call simply has none.
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
    // Sanctum cookie auth needs credentials on every call.
    credentials: "include",
  });

  if (!response.ok) throw await ApiError.from(response);
  if (response.status === 204) return undefined as T;
  return (await response.json()) as T;
}

export const apiGet = <T>(path: string, params?: ListParams) =>
  request<T>("GET", path, { params });

export const apiPost = <T>(path: string, body?: unknown) =>
  request<T>("POST", path, { body });

export const apiPatch = <T>(path: string, body?: unknown) =>
  request<T>("PATCH", path, { body });

export const apiDelete = <T>(path: string) => request<T>("DELETE", path);
