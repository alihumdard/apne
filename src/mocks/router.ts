import { ApiError } from "@/lib/api/errors";
import type { ListParams } from "@/lib/api/types";
import { verifyCard } from "@/mocks/handlers/cards";
import {
  getOffer,
  getOfferFacets,
  listOffers,
  listPublicOffers,
  listSimilarOffers,
} from "@/mocks/handlers/offers";

/**
 * In-process stand-in for the HTTP layer.
 *
 * Dispatching on the same paths the Laravel API will expose keeps the service
 * modules honest: they are written against real URLs, not against fixture
 * imports, so swapping transports touches only lib/api/client.ts.
 *
 * MSW was considered and rejected — a service worker buys fidelity we do not
 * need (we own both sides) at the cost of dev/prod divergence and SSR setup.
 */

/** Latency so loading and empty states are visible during the demo. */
const LATENCY_MS = 220;

type Handler = (context: {
  params: ListParams;
  body: unknown;
  match: RegExpMatchArray;
}) => unknown;

type Route = { method: string; pattern: RegExp; handle: Handler };

const routes: Route[] = [
  {
    method: "GET",
    pattern: /^\/offers\/facets$/,
    handle: () => getOfferFacets(),
  },
  {
    method: "GET",
    pattern: /^\/offers\/public$/,
    handle: ({ params }) => listPublicOffers(params),
  },
  {
    method: "GET",
    pattern: /^\/offers\/([^/]+)\/similar$/,
    handle: ({ match }) => ({ data: listSimilarOffers(match[1]) }),
  },
  {
    method: "GET",
    pattern: /^\/offers\/([^/]+)$/,
    handle: ({ match }) => {
      const offer = getOffer(match[1]);
      if (!offer) {
        throw new ApiError(404, { message: "Offre introuvable." });
      }
      return offer;
    },
  },
  {
    method: "GET",
    pattern: /^\/offers$/,
    handle: ({ params }) => listOffers(params),
  },
  {
    method: "GET",
    pattern: /^\/verify\/([^/]+)$/,
    handle: ({ match }) => ({ data: verifyCard(decodeURIComponent(match[1])) }),
  },
];

export async function mockRequest<T>(
  method: string,
  path: string,
  params?: ListParams,
  body?: unknown,
): Promise<T> {
  await new Promise((resolve) => setTimeout(resolve, LATENCY_MS));

  for (const route of routes) {
    if (route.method !== method) continue;
    const match = path.match(route.pattern);
    if (match) {
      return route.handle({
        params: params ?? {},
        body,
        match,
      }) as T;
    }
  }

  throw new ApiError(404, {
    message: `Aucun gestionnaire simulé pour ${method} ${path}.`,
  });
}
