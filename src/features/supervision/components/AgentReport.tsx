"use client";

import {
  Building2,
  CheckCircle2,
  Clock,
  Download,
  FileText,
  FolderCheck,
  LogIn,
  LogOut,
  Mail,
  UserCheck,
} from "lucide-react";
import { useTranslations } from "next-intl";

import { KpiCard } from "@/components/shared/KpiCard";
import { Timeline, type TimelineItem } from "@/components/shared/Timeline";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { REGIONS } from "@/config/roles";
import { useAgentReport } from "@/features/supervision/hooks";
import { formatLongDate } from "@/lib/format";

/** S19 — one agent's activity and daily report. */
export function AgentReport({ agentId }: { agentId: string }) {
  const t = useTranslations();
  const { data, isPending } = useAgentReport(agentId);

  if (isPending || !data) {
    return <Skeleton className="h-96 rounded-xl" />;
  }

  const report = data.data;
  const agent = report.agent;
  const region = REGIONS.find((item) => item.code === agent.region_code);

  const totalActions =
    report.comptes_valides +
    report.offres_validees +
    report.dossiers_traites +
    report.autres_actions;

  const items: TimelineItem[] = report.activites.map((activity) => ({
    key: activity.id,
    title: activity.libelle,
    description: activity.detail ?? undefined,
    date: activity.heure,
    state: "done",
  }));

  return (
    <div className="space-y-5">
      <Card>
        <CardContent className="flex flex-wrap items-center gap-4">
          <span
            className="flex size-14 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground"
            aria-hidden="true"
          >
            {agent.prenom.charAt(0)}
            {agent.nom.charAt(0)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-lg font-extrabold text-primary-dark">
              {agent.prenom} {agent.nom}
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              <Badge tone="primary">{t(`roles.${agent.role}`)}</Badge>
              <span className="flex items-center gap-1.5">
                <Building2 className="size-3.5" aria-hidden="true" />
                {agent.bureau} · {region?.name}
              </span>
              <span>
                {t("supervision.matricule")} : {agent.matricule}
              </span>
              <span className="flex items-center gap-1.5">
                <Mail className="size-3.5" aria-hidden="true" />
                {agent.email}
              </span>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <p className="text-xs text-muted-foreground">
              {formatLongDate(report.date)}
            </p>
            <div className="flex items-center gap-2 text-xs">
              <Badge tone="success">
                <LogIn aria-hidden="true" />
                {agent.heure_connexion ?? "—"}
              </Badge>
              <Badge tone="muted">
                <LogOut aria-hidden="true" />
                {agent.heure_deconnexion ?? "—"}
              </Badge>
            </div>
            {agent.heure_deconnexion ? (
              <Badge tone="success">
                <CheckCircle2 aria-hidden="true" />
                {t("supervision.dayComplete")}
              </Badge>
            ) : null}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label={t("supervision.validatedAccounts")}
          value={report.comptes_valides}
          icon={UserCheck}
          tone="success"
        />
        <KpiCard
          label={t("supervision.validatedOffers")}
          value={report.offres_validees}
          icon={FileText}
          tone="info"
        />
        <KpiCard
          label={t("supervision.processedFiles")}
          value={report.dossiers_traites}
          icon={FolderCheck}
          tone="pending"
        />
        <KpiCard
          label={t("supervision.averageTime")}
          value={report.delai_moyen}
          icon={Clock}
          tone="muted"
        />
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
        <Card>
          <CardHeader>
            <CardTitle>{t("supervision.chronological")}</CardTitle>
          </CardHeader>
          <CardContent>
            <Timeline items={items} />
          </CardContent>
        </Card>

        <div className="space-y-5">
          <Card>
            <CardHeader>
              <CardTitle>{t("supervision.daySummary")}</CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="divide-y divide-border-subtle text-sm">
                <Row
                  label={t("supervision.validatedAccounts")}
                  value={report.comptes_valides}
                />
                <Row
                  label={t("supervision.validatedOffers")}
                  value={report.offres_validees}
                />
                <Row
                  label={t("supervision.processedFiles")}
                  value={report.dossiers_traites}
                />
                <Row
                  label={t("supervision.otherActions")}
                  value={report.autres_actions}
                />
                <div className="flex items-center justify-between gap-2 py-2 font-bold text-primary-dark">
                  <dt>{t("supervision.totalActions")}</dt>
                  <dd>{totalActions}</dd>
                </div>
              </dl>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t("supervision.observations")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm leading-6 text-muted-foreground">
                {report.observations}
              </p>
              <div className="grid gap-2">
                <Button variant="accent">
                  <Download aria-hidden="true" />
                  {t("supervision.downloadPdf")}
                </Button>
                <Button variant="outline">
                  <Mail aria-hidden="true" />
                  {t("supervision.sendEmail")}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center justify-between gap-2 py-2">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-semibold text-primary-dark">{value}</dd>
    </div>
  );
}
