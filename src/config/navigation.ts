import {
  Briefcase,
  Building2,
  ClipboardCheck,
  FileText,
  Files,
  Gauge,
  IdCard,
  LayoutDashboard,
  Plane,
  Settings,
  ShieldCheck,
  Sparkles,
  UserCircle,
  Users,
  type LucideIcon,
} from "lucide-react";

import { STAFF_ROLES, type Role } from "./roles";

export type NavItem = {
  href: string;
  labelKey: string;
  icon: LucideIcon;
  /** Roles allowed to see this entry. */
  roles: readonly Role[];
  /**
   * Sub-entries, shown indented under the parent when it is the open
   * section. A section whose screens have no other way in belongs here
   * rather than behind a row of tabs that scrolls its last one out of
   * sight.
   */
  children?: readonly { href: string; labelKey: string }[];
  /**
   * The heading this entry sits under in the sidebar. Entries carrying
   * the same group are drawn together beneath it, in order; an entry
   * without one sits above the first heading, which is where the
   * dashboard belongs.
   */
  group?: string;
};

/**
 * Public top navigation, following the approved homepage artwork.
 *
 * Every item opens a page of its own. Each has its own banner and
 * content, so scrolling to a homepage section instead would leave those
 * pages reachable only by typing their address.
 */
export const publicNav = [
  { href: "/", labelKey: "nav.public.home" },
  { href: "/a-propos", labelKey: "nav.public.about" },
  {
    href: "/services",
    labelKey: "nav.public.services",
    children: [
      { href: "/carte-anpe", labelKey: "nav.public.card" },
      { href: "/visas-travail", labelKey: "nav.public.visas" },
      { href: "/employeurs", labelKey: "nav.public.employerSpace" },
    ],
  },
  { href: "/offres", labelKey: "nav.public.offers" },
  { href: "/employeurs", labelKey: "nav.public.employers" },
  { href: "/actualites", labelKey: "nav.public.news" },
  { href: "/contact", labelKey: "nav.public.contact" },
] as const;

export const jobSeekerNav: readonly NavItem[] = [
  {
    href: "/demandeur",
    labelKey: "nav.jobSeeker.dashboard",
    icon: LayoutDashboard,
    roles: ["demandeur"],
  },
  {
    href: "/demandeur/profil",
    group: "nav.groups.myFile",
    labelKey: "nav.jobSeeker.profile",
    icon: UserCircle,
    roles: ["demandeur"],
  },
  {
    href: "/demandeur/documents",
    group: "nav.groups.myFile",
    labelKey: "nav.jobSeeker.documents",
    icon: Files,
    roles: ["demandeur"],
  },
  {
    href: "/demandeur/offres",
    group: "nav.groups.mySearch",
    labelKey: "nav.jobSeeker.recommended",
    icon: Sparkles,
    roles: ["demandeur"],
  },
  {
    href: "/demandeur/candidatures",
    group: "nav.groups.mySearch",
    labelKey: "nav.jobSeeker.applications",
    icon: FileText,
    roles: ["demandeur"],
  },
  {
    href: "/demandeur/carte",
    group: "nav.groups.myAccount",
    labelKey: "nav.jobSeeker.card",
    icon: IdCard,
    roles: ["demandeur"],
  },
  {
    href: "/demandeur/parametres",
    group: "nav.groups.myAccount",
    labelKey: "nav.jobSeeker.settings",
    icon: Settings,
    roles: ["demandeur"],
  },
];

export const employerNav: readonly NavItem[] = [
  {
    href: "/employeur",
    labelKey: "nav.employer.dashboard",
    icon: LayoutDashboard,
    roles: ["employeur"],
  },
  {
    href: "/employeur/entreprise",
    group: "nav.groups.myCompany",
    labelKey: "nav.employer.company",
    icon: Building2,
    roles: ["employeur"],
  },
  {
    href: "/employeur/offres",
    group: "nav.groups.recruitment",
    labelKey: "nav.employer.offers",
    icon: Briefcase,
    roles: ["employeur"],
  },
  {
    href: "/employeur/candidats",
    group: "nav.groups.recruitment",
    labelKey: "nav.employer.candidates",
    icon: Users,
    roles: ["employeur"],
  },
  {
    href: "/employeur/visas",
    group: "nav.groups.procedures",
    labelKey: "nav.employer.visas",
    icon: Plane,
    roles: ["employeur"],
  },
  {
    href: "/employeur/parametres",
    group: "nav.groups.procedures",
    labelKey: "nav.employer.settings",
    icon: Settings,
    roles: ["employeur"],
  },
];

/**
 * Staff sidebar — architecture doc §5.3 permission matrix.
 * Version 1 excludes Approvisionnement and Stocks & Actifs (correction G3).
 */
export const staffNav: readonly NavItem[] = [
  {
    href: "/espace",
    labelKey: "nav.staff.dashboard",
    icon: LayoutDashboard,
    roles: STAFF_ROLES,
  },
  {
    href: "/espace/demandeurs",
    group: "nav.groups.management",
    labelKey: "nav.staff.jobSeekers",
    icon: Users,
    roles: ["administrateur", "directeur", "conseiller"],
  },
  {
    href: "/espace/employeurs",
    group: "nav.groups.management",
    labelKey: "nav.staff.employers",
    icon: Building2,
    roles: ["administrateur", "directeur", "conseiller"],
  },
  {
    href: "/espace/offres",
    group: "nav.groups.management",
    labelKey: "nav.staff.offers",
    icon: Briefcase,
    roles: ["administrateur", "directeur", "conseiller"],
  },
  {
    href: "/espace/candidatures",
    group: "nav.groups.management",
    labelKey: "nav.staff.applications",
    icon: FileText,
    roles: ["administrateur", "directeur", "conseiller"],
  },
  {
    href: "/espace/cartes",
    group: "nav.groups.services",
    labelKey: "nav.staff.cards",
    icon: IdCard,
    roles: ["administrateur", "directeur", "conseiller"],
  },
  {
    href: "/espace/visas",
    group: "nav.groups.services",
    labelKey: "nav.staff.visas",
    icon: Plane,
    roles: [
      "administrateur",
      "directeur",
      "agent_visas",
      "representant_ministeriel",
    ],
  },
  {
    href: "/espace/validation",
    group: "nav.groups.monitoring",
    labelKey: "nav.staff.validation",
    icon: ClipboardCheck,
    roles: ["administrateur", "directeur", "conseiller"],
  },
  {
    href: "/espace/supervision",
    group: "nav.groups.monitoring",
    labelKey: "nav.staff.supervision",
    icon: Gauge,
    roles: ["administrateur", "directeur"],
  },
  {
    href: "/espace/statistiques",
    group: "nav.groups.monitoring",
    labelKey: "nav.staff.statistics",
    icon: Sparkles,
    // The visa agent holds `voir_statistiques` in the permission matrix,
    // so the entry was hidden from a role the server grants it to.
    roles: ["administrateur", "directeur", "conseiller", "agent_visas"],
  },
  {
    href: "/espace/administration/utilisateurs",
    group: "nav.groups.administration",
    labelKey: "nav.staff.administration",
    icon: ShieldCheck,
    roles: ["administrateur"],
    children: [
      { href: "/espace/administration/utilisateurs", labelKey: "nav.staff.adminUsers" },
      { href: "/espace/administration/roles", labelKey: "admin.permissionMatrix" },
      { href: "/espace/administration/referentiels", labelKey: "admin.referenceTitle" },
      { href: "/espace/administration/matching", labelKey: "admin.matchingTitle" },
      { href: "/espace/administration/circuit-visas", labelKey: "nav.staff.adminCircuit" },
      { href: "/espace/administration/journal", labelKey: "admin.auditTitle" },
    ],
  },
];

/**
 * Nav sets keyed by zone.
 *
 * Client components look the set up by key rather than receiving it as a prop:
 * a NavItem holds an icon *component*, which React cannot serialise across the
 * server/client boundary.
 */
export const NAV_SETS = {
  staff: () => staffNav,
  jobSeeker: () => jobSeekerNav,
  employer: () => employerNav,
} as const;

export type NavKey = keyof typeof NAV_SETS;

export function visibleNav(items: readonly NavItem[], role: Role) {
  return items.filter((item) => item.roles.includes(role));
}

/**
 * Longest-prefix active match.
 *
 * A plain equality check leaves detail routes such as /espace/visas/[id] with
 * no highlighted parent. Section roots are excluded from prefix matching so
 * they only light up on an exact match.
 */
export function isNavItemActive(
  href: string,
  pathname: string,
  sectionRoots: readonly string[] = ["/espace", "/demandeur", "/employeur"],
) {
  if (href === pathname) return true;
  if (sectionRoots.includes(href)) return false;
  return pathname.startsWith(`${href}/`);
}

/** Of several matching entries, the most specific one wins. */
export function activeNavHref(items: readonly NavItem[], pathname: string) {
  return items
    .filter((item) => isNavItemActive(item.href, pathname))
    .sort((a, b) => b.href.length - a.href.length)[0]?.href;
}
