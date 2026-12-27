import { ApiError } from "@/lib/api/errors";
import type { ListParams } from "@/lib/api/types";
import {
  getApplication,
  listApplications,
} from "@/mocks/handlers/applications";
import { verifyCard } from "@/mocks/handlers/cards";
import {
  getCurrentEmployer,
  getEmployerDashboard,
  getEmployerUsers,
} from "@/mocks/handlers/employers";
import {
  getCurrentJobSeeker,
  getJobSeeker,
  getJobSeekerDashboard,
  listJobSeekers,
  listRecommendedOffers,
} from "@/mocks/handlers/jobSeekers";
import {
  getOffer,
  getOfferFacets,
  listOffers,
  listPublicOffers,
  listSimilarOffers,
} from "@/mocks/handlers/offers";
import {
  generateActivationCode,
  getMatchingSettings,
  getPermissionMatrix,
  getStaffSummary,
  addVisaStep,
  deleteVisaStep,
  getVisaWorkflow,
  updateVisaStep,
  listStaffAccounts,
} from "@/mocks/handlers/admin";
import { getDashboardStats } from "@/mocks/handlers/stats";
import {
  getAgentReport,
  getAuditSummary,
  getSupervisionSummary,
  listAgents,
  listAuditEntries,
} from "@/mocks/handlers/supervision";
import {
  getValidationCounts,
  listValidationItems,
} from "@/mocks/handlers/validation";
import { getVisa, listVisas } from "@/mocks/handlers/visas";

/**
 * In-process stand-in for the HTTP layer.
 *
 * Dispatching on the same paths the Laravel API will expose keeps the service
 * modules honest: they are written against real URLs, not against fixture
 * imports, so swapping transports touches only lib/api/client.ts.
 */

/** Latency so loading and empty states are visible during the demo. */
const LATENCY_MS = 220;

type Handler = (context: {
  params: ListParams;
  body: unknown;
  match: RegExpMatchArray;
}) => unknown;

type Route = { method: string; pattern: RegExp; handle: Handler };

/** More specific patterns must come before their generic siblings. */
const routes: Route[] = [
  // Offers
  { method: "GET", pattern: /^\/offers\/facets$/, handle: () => getOfferFacets() },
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
      if (!offer) throw new ApiError(404, { message: "Offre introuvable." });
      return offer;
    },
  },
  { method: "GET", pattern: /^\/offers$/, handle: ({ params }) => listOffers(params) },

  // Job seekers
  { method: "GET", pattern: /^\/me\/job-seeker$/, handle: () => getCurrentJobSeeker() },
  {
    method: "GET",
    pattern: /^\/job-seekers\/([^/]+)\/recommended-offers$/,
    handle: ({ match, params }) => listRecommendedOffers(match[1], params),
  },
  {
    method: "GET",
    pattern: /^\/job-seekers\/([^/]+)\/dashboard$/,
    handle: ({ match }) => getJobSeekerDashboard(match[1]),
  },
  {
    method: "GET",
    pattern: /^\/job-seekers\/([^/]+)$/,
    handle: ({ match }) => {
      const seeker = getJobSeeker(match[1]);
      if (!seeker) {
        throw new ApiError(404, { message: "Demandeur introuvable." });
      }
      return seeker;
    },
  },
  {
    method: "GET",
    pattern: /^\/job-seekers$/,
    handle: ({ params }) => listJobSeekers(params),
  },

  // Employers
  { method: "GET", pattern: /^\/me\/employer$/, handle: () => getCurrentEmployer() },
  {
    method: "GET",
    pattern: /^\/employers\/([^/]+)\/dashboard$/,
    handle: ({ match }) => getEmployerDashboard(match[1]),
  },
  {
    method: "GET",
    pattern: /^\/employers\/([^/]+)\/users$/,
    handle: ({ match }) => getEmployerUsers(match[1]),
  },

  // Applications
  {
    method: "GET",
    pattern: /^\/applications\/([^/]+)$/,
    handle: ({ match }) => {
      const application = getApplication(match[1]);
      if (!application) {
        throw new ApiError(404, { message: "Candidature introuvable." });
      }
      return application;
    },
  },
  {
    method: "GET",
    pattern: /^\/applications$/,
    handle: ({ params }) => listApplications(params),
  },

  // Work visas
  {
    method: "GET",
    pattern: /^\/visas\/([^/]+)$/,
    handle: ({ match }) => {
      const visa = getVisa(match[1]);
      if (!visa) throw new ApiError(404, { message: "Dossier introuvable." });
      return visa;
    },
  },
  { method: "GET", pattern: /^\/visas$/, handle: ({ params }) => listVisas(params) },

  // Supervision
  {
    method: "GET",
    pattern: /^\/supervision\/summary$/,
    handle: ({ params }) => getSupervisionSummary(params),
  },
  {
    method: "GET",
    pattern: /^\/supervision\/agents\/([^/]+)\/report$/,
    handle: ({ match }) => {
      const report = getAgentReport(match[1]);
      if (!report) throw new ApiError(404, { message: "Agent introuvable." });
      return report;
    },
  },
  {
    method: "GET",
    pattern: /^\/supervision\/agents$/,
    handle: ({ params }) => listAgents(params),
  },

  // Validation queue
  {
    method: "GET",
    pattern: /^\/validation\/counts$/,
    handle: () => getValidationCounts(),
  },
  {
    method: "GET",
    pattern: /^\/validation$/,
    handle: ({ params }) => listValidationItems(params),
  },

  // Statistics
  {
    method: "GET",
    pattern: /^\/stats\/dashboard$/,
    handle: ({ params }) => getDashboardStats(params),
  },

  // Administration
  { method: "GET", pattern: /^\/admin\/users\/summary$/, handle: () => getStaffSummary() },
  {
    method: "GET",
    pattern: /^\/admin\/users\/activation-code$/,
    handle: () => generateActivationCode(),
  },
  {
    method: "GET",
    pattern: /^\/admin\/users$/,
    handle: ({ params }) => listStaffAccounts(params),
  },
  { method: "GET", pattern: /^\/admin\/roles$/, handle: () => getPermissionMatrix() },
  { method: "GET", pattern: /^\/admin\/matching$/, handle: () => getMatchingSettings() },
  { method: "GET", pattern: /^\/admin\/visa-workflow$/, handle: () => getVisaWorkflow() },
  // §9.5: the circuit is the administrator's to change, in the demo as in
  // the live API. The step routes come first, before the generic pattern.
  {
    method: "POST",
    pattern: /^\/admin\/visa-workflow\/steps$/,
    handle: ({ body }) => addVisaStep(body as Record<string, unknown>),
  },
  {
    method: "PATCH",
    pattern: /^\/admin\/visa-workflow\/steps\/([^/]+)$/,
    handle: ({ body, match }) =>
      updateVisaStep(match[1], body as Record<string, unknown>),
  },
  {
    method: "DELETE",
    pattern: /^\/admin\/visa-workflow\/steps\/([^/]+)$/,
    handle: ({ match }) => deleteVisaStep(match[1]),
  },
  { method: "GET", pattern: /^\/admin\/audit\/summary$/, handle: () => getAuditSummary() },
  {
    method: "GET",
    pattern: /^\/admin\/audit$/,
    handle: ({ params }) => listAuditEntries(params),
  },

  // Public card verification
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
      return route.handle({ params: params ?? {}, body, match }) as T;
    }
  }

  throw new ApiError(404, {
    message: `Aucun gestionnaire simulé pour ${method} ${path}.`,
  });
}
