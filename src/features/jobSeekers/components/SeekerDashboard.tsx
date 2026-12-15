"use client";

import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarCheck,
  Clock,
  IdCard,
  Send,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";

import { EmptyState } from "@/components/shared/EmptyState";
import { KpiCard, KpiCardSkeleton } from "@/components/shared/KpiCard";
import { ScoreBadge } from "@/components/shared/ScoreBadge";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { OfferCard } from "@/features/offers/components/OfferCard";
import {
  useCurrentJobSeeker,
  useJobSeekerDashboard,
  useRecommendedOffers,
} from "@/features/jobSeekers/hooks";
import { useRegions } from "@/features/reference/hooks";
import { formatDate } from "@/lib/format";

/** S07 — job seeker dashboard. */
export function SeekerDashboard() {
  const t = useTranslations();
  const { data: me } = useCurrentJobSeeker();
  const { data: regions } = useRegions();
  const seeker = me?.data;
  const seekerId = seeker?.id ?? "";

  const { data: dashboard, isPending } = useJobSeekerDashboard(seekerId);
  const { data: recommended } = useRecommendedOffers(seekerId, {
    per_page: 4,
  });

  const stats = dashboard?.data;

  return (
    <div className="space-y-5">
      <Card>
        <CardContent className="flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-primary-dark">
              {t("seeker.completeness")}
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {seeker
                ? t("seeker.completenessHint", { percent: seeker.completude })
                : null}
            </p>
            <div className="mt-3 flex items-center gap-3">
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-border-subtle">
                <div
                  className="h-full rounded-full bg-status-success transition-[width]"
                  style={{ width: `${seeker?.completude ?? 0}%` }}
                />
              </div>
              <span className="text-sm font-bold text-primary-dark tabular-nums">
                {seeker?.completude ?? 0} %
              </span>
            </div>
          </div>
          <Button asChild variant="accent">
            <Link href="/demandeur/profil">{t("seeker.completeProfile")}</Link>
          </Button>
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {isPending || !stats
          ? Array.from({ length: 4 }).map((_, index) => (
              <KpiCardSkeleton key={index} />
            ))
          : [
              {
                label: t("seeker.kpiSent"),
                value: stats.candidatures_envoyees,
                icon: Send,
                tone: "info" as const,
              },
              {
                label: t("seeker.kpiInProgress"),
                value: stats.en_cours,
                icon: Clock,
                tone: "pending" as const,
              },
              {
                label: t("seeker.kpiInterviews"),
                value: stats.entretiens,
                icon: CalendarCheck,
                tone: "success" as const,
              },
              {
                label: t("seeker.kpiRecommended"),
                value: stats.offres_recommandees,
                icon: Sparkles,
                tone: "muted" as const,
              },
            ].map((kpi) => <KpiCard key={kpi.label} {...kpi} />)}
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-5">
          <Card>
            <CardHeader>
              <CardTitle>
                <Sparkles className="size-4" aria-hidden="true" />
                {t("seeker.recommendedTitle")}
              </CardTitle>
              <Link
                href="/demandeur/offres"
                className="flex items-center gap-1.5 rounded-sm text-sm font-bold text-primary hover:text-primary-dark focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              >
                {t("seeker.recommendedAll")}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </CardHeader>
            <CardContent className="grid gap-3 md:grid-cols-2">
              {recommended?.data.length
                ? recommended.data.map((offer) => (
                    <OfferCard
                      key={offer.id}
                      offer={offer}
                      badge={<ScoreBadge score={offer.score} />}
                    />
                  ))
                : Array.from({ length: 4 }).map((_, index) => (
                    <Skeleton key={index} className="h-40 rounded-xl" />
                  ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>
                <BriefcaseBusiness className="size-4" aria-hidden="true" />
                {t("seeker.recentApplications")}
              </CardTitle>
              <Link
                href="/demandeur/candidatures"
                className="flex items-center gap-1.5 rounded-sm text-sm font-bold text-primary hover:text-primary-dark focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              >
                {t("seeker.allApplications")}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </CardHeader>
            <CardContent className="p-0">
              {stats?.dernieres_candidatures.length ? (
                <ul className="divide-y divide-border-subtle">
                  {stats.dernieres_candidatures.map((application) => (
                    <li
                      key={application.id}
                      className="flex flex-wrap items-center justify-between gap-3 px-5 py-3"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-primary-dark">
                          {application.offre.intitule}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {application.offre.employeur.raison_sociale} ·{" "}
                          {formatDate(application.date_candidature)}
                        </p>
                      </div>
                      <StatusBadge
                        kind="application"
                        status={application.statut}
                      />
                    </li>
                  ))}
                </ul>
              ) : (
                <EmptyState
                  title={t("table.noResults")}
                  description={t("seeker.applicationsSubtitle")}
                />
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-5">
          <Card>
            <CardHeader>
              <CardTitle>
                <IdCard className="size-4" aria-hidden="true" />
                {t("seeker.myCard")}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-center">
              <p className="font-mono text-sm font-bold text-primary-dark">
                {seeker?.id ?? "—"}
              </p>
              <p className="text-sm text-muted-foreground">
                {seeker ? `${seeker.prenom} ${seeker.nom}` : null}
              </p>
              <Button asChild variant="outline" className="w-full">
                <Link href="/demandeur/carte">{t("seeker.viewCard")}</Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t("seeker.profileSummary")}</CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="divide-y divide-border-subtle text-sm">
                {[
                  {
                    label: t("seeker.fullName"),
                    value: seeker ? `${seeker.prenom} ${seeker.nom}` : "—",
                  },
                  {
                    label: t("common.region"),
                    value:
                      regions?.data.find(
                        (region) => region.code === seeker?.region_code,
                      )?.nom ?? "—",
                  },
                  {
                    label: t("seeker.domain"),
                    value: seeker?.secteur
                      ? t(`sectors.${seeker.secteur}`)
                      : "—",
                  },
                  {
                    label: t("offers.experience"),
                    value: seeker?.experience
                      ? t(`experienceLevels.${seeker.experience}`)
                      : "—",
                  },
                  {
                    label: t("offers.educationLevel"),
                    value: seeker?.niveau_etudes
                      ? t(`educationLevels.${seeker.niveau_etudes}`)
                      : "—",
                  },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-2 py-2"
                  >
                    {/* The label carries the weight, as on the profile
                        card: it is what the eye looks for. */}
                    <dt className="text-sm font-semibold text-muted-foreground">
                      {row.label}
                    </dt>
                    <dd className="text-right text-sm text-foreground capitalize">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <Button asChild variant="outline" className="mt-4 w-full">
                <Link href="/demandeur/profil">{t("seeker.editProfile")}</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
