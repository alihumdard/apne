import type { ListParams } from "@/lib/api/types";

/**
 * Hierarchical query keys, so invalidation is never guesswork: invalidating
 * `qk.offers.all` clears every offer list and detail in one call.
 */
export const qk = {
  offers: {
    all: ["offers"] as const,
    list: (params: ListParams) => ["offers", "list", params] as const,
    publicList: (params: ListParams) =>
      ["offers", "public-list", params] as const,
    detail: (id: string) => ["offers", "detail", id] as const,
    similar: (id: string) => ["offers", "similar", id] as const,
    facets: () => ["offers", "facets"] as const,
  },
  applications: {
    all: ["applications"] as const,
    list: (params: ListParams) => ["applications", "list", params] as const,
    detail: (id: string) => ["applications", "detail", id] as const,
  },
  jobSeekers: {
    all: ["job-seekers"] as const,
    list: (params: ListParams) => ["job-seekers", "list", params] as const,
    detail: (id: string) => ["job-seekers", "detail", id] as const,
  },
  employers: {
    all: ["employers"] as const,
    list: (params: ListParams) => ["employers", "list", params] as const,
    detail: (id: string) => ["employers", "detail", id] as const,
  },
  cards: {
    all: ["cards"] as const,
    list: (params: ListParams) => ["cards", "list", params] as const,
    detail: (id: string) => ["cards", "detail", id] as const,
  },
  visas: {
    all: ["visas"] as const,
    list: (params: ListParams) => ["visas", "list", params] as const,
    detail: (id: string) => ["visas", "detail", id] as const,
  },
  supervision: {
    all: ["supervision"] as const,
    agents: (params: ListParams) => ["supervision", "agents", params] as const,
    agent: (id: string) => ["supervision", "agent", id] as const,
  },
  stats: {
    all: ["stats"] as const,
    dashboard: (params: ListParams) =>
      ["stats", "dashboard", params] as const,
  },
} as const;
