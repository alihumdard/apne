"use client";

import {
  ArrowRight,
  BriefcaseBusiness,
  Eye,
  Globe,
  Handshake,
  Pencil,
  Plus,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";

import { EmptyState } from "@/components/shared/EmptyState";
import { KpiCard, KpiCardSkeleton } from "@/components/shared/KpiCard";
import { ScoreBadge } from "@/components/shared/ScoreBadge";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  useCurrentEmployer,
  useEmployerDashboard,
} from "@/features/employers/hooks";
import { formatDate, formatNumber } from "@/lib/format";

/** S12 — employer dashboard. */
export function EmployerDashboard() {
  const t = useTranslations();
  const { data: me } = useCurrentEmployer();
  const employerId = me?.data.id ?? "";
  const { data, isPending } = useEmployerDashboard(employerId);

  const stats = data?.data;

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {isPending || !stats
          ? Array.from({ length: 4 }).map((_, index) => (
              <KpiCardSkeleton key={index} />
            ))
          : [
              {
                label: t("employer.kpiActiveOffers"),
                value: stats.offres_actives,
                icon: BriefcaseBusiness,
                tone: "success" as const,
              },
              {
                label: t("employer.kpiApplications"),
                value: formatNumber(stats.candidatures_recues),
                icon: Users,
                tone: "info" as const,
              },
              {
                label: t("employer.kpiHires"),
                value: stats.recrutements,
                icon: Handshake,
                tone: "pending" as const,
              },
              {
                label: t("employer.kpiVisas"),
                value: stats.dossiers_visa,
                icon: Globe,
                tone: "muted" as const,
              },
            ].map((kpi) => <KpiCard key={kpi.label} {...kpi} />)}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            <BriefcaseBusiness className="size-4" aria-hidden="true" />
            {t("employer.myOffers")}
          </CardTitle>
          <Button asChild variant="accent" size="sm">
            <Link href="/employeur/offres/nouvelle">
              <Plus aria-hidden="true" />
              {t("employer.publishOffer")}
            </Link>
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          {stats?.offres.length ? (
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-canvas">
                  <TableHead>{t("employer.offerTitle")}</TableHead>
                  <TableHead>{t("employer.location")}</TableHead>
                  <TableHead className="text-right">
                    {t("employer.candidates")}
                  </TableHead>
                  <TableHead>{t("common.status")}</TableHead>
                  <TableHead className="text-right">
                    {t("common.actions")}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {stats.offres.map((offer) => (
                  <TableRow key={offer.id}>
                    <TableCell className="font-semibold text-primary-dark">
                      {offer.intitule}
                    </TableCell>
                    <TableCell className="text-sm">{offer.lieu}</TableCell>
                    <TableCell className="text-right font-semibold">
                      {offer.nb_candidatures}
                    </TableCell>
                    <TableCell>
                      <StatusBadge kind="offer" status={offer.statut} />
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button
                          asChild
                          variant="ghost"
                          size="icon"
                          aria-label={t("common.view")}
                        >
                          <Link href={`/offres/${offer.id}`}>
                            <Eye className="size-4" aria-hidden="true" />
                          </Link>
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={t("common.edit")}
                        >
                          <Pencil className="size-4" aria-hidden="true" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <EmptyState
              title={t("offers.noneTitle")}
              description={t("employer.offersSubtitle")}
            />
          )}
        </CardContent>
      </Card>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>
              <Users className="size-4" aria-hidden="true" />
              {t("employer.topCandidates")}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {stats?.meilleurs_candidats.length ? (
              <ul className="divide-y divide-border-subtle">
                {stats.meilleurs_candidats.map((application) => (
                  <li
                    key={application.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-5 py-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-primary-dark">
                        {application.demandeur.prenom}{" "}
                        {application.demandeur.nom}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {application.demandeur.metier}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <ScoreBadge score={application.score} />
                      <Button asChild variant="ghost" size="sm">
                        <Link href="/employeur/candidats">
                          {t("employer.viewProfile")}
                        </Link>
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState title={t("table.noResults")} />
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>
              <Globe className="size-4" aria-hidden="true" />
              {t("employer.myVisas")}
            </CardTitle>
            <Link
              href="/employeur/visas"
              className="flex items-center gap-1.5 rounded-sm text-sm font-bold text-primary hover:text-primary-dark focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              {t("common.view")}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </CardHeader>
          <CardContent className="p-0">
            {stats?.visas.length ? (
              <ul className="divide-y divide-border-subtle">
                {stats.visas.map((visa) => (
                  <li key={visa.id} className="px-5 py-3">
                    <Link
                      href={`/employeur/visas/${visa.id}`}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-sm focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-primary-dark">
                          {visa.travailleur.prenom} {visa.travailleur.nom}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {visa.poste} · {formatDate(visa.date_depot)}
                        </p>
                      </div>
                      <StatusBadge kind="visa" status={visa.statut} />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState
                title={t("visaFile.noFiles")}
                description={t("visaFile.noFilesHint")}
              />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
