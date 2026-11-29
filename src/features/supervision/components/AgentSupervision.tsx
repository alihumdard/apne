"use client";

import {
  CircleDot,
  Clock,
  FileSpreadsheet,
  Users,
  WifiOff,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { DataTable, type Column } from "@/components/shared/DataTable";
import { FilterBar } from "@/components/shared/FilterBar";
import { KpiCard, KpiCardSkeleton } from "@/components/shared/KpiCard";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { REGIONS } from "@/config/roles";
import { AGENT_STATUSES } from "@/config/statuses";
import {
  useAgents,
  useSupervisionSummary,
} from "@/features/supervision/hooks";
import { formatRelative } from "@/lib/format";
import { useListParams } from "@/lib/use-list-params";
import type { Agent } from "@/types/supervision";

/** S18 — agent supervision for directors. */
export function AgentSupervision() {
  const t = useTranslations();
  const { params, setParams, resetFilters } = useListParams();
  const { data, isPending, isError, refetch } = useAgents(params);
  const { data: summary } = useSupervisionSummary({ filter: params.filter });

  const stats = summary?.data;

  const columns: Column<Agent>[] = [
    {
      key: "nom",
      header: t("supervision.agent"),
      sortable: true,
      cell: (agent) => (
        <div className="min-w-0">
          <p className="truncate font-semibold text-primary-dark">
            {agent.prenom} {agent.nom}
          </p>
          <p className="truncate text-xs text-muted-foreground">
            {t(`roles.${agent.role}`)}
          </p>
        </div>
      ),
    },
    {
      key: "bureau",
      header: t("supervision.office"),
      cell: (agent) => <span className="text-sm">{agent.bureau}</span>,
    },
    {
      key: "statut",
      header: t("common.status"),
      cell: (agent) => <StatusBadge kind="agent" status={agent.statut} />,
    },
    {
      key: "derniere_activite",
      header: t("supervision.lastActivity"),
      sortable: true,
      cell: (agent) => (
        <span className="text-sm whitespace-nowrap text-muted-foreground">
          {formatRelative(agent.derniere_activite)}
        </span>
      ),
    },
    {
      key: "connexion",
      header: t("supervision.login"),
      cell: (agent) => (
        <span className="text-sm tabular-nums">
          {agent.heure_connexion ?? "—"}
        </span>
      ),
    },
    {
      key: "actions_jour",
      header: t("supervision.dayActions"),
      sortable: true,
      cell: (agent) => (
        <span className="text-xs whitespace-nowrap">
          {t("supervision.validations", { count: agent.validations_jour })} ·{" "}
          {t("supervision.files", { count: agent.dossiers_jour })}
        </span>
      ),
    },
    {
      key: "details",
      header: t("common.details"),
      className: "text-right",
      headerClassName: "text-right",
      cell: (agent) => (
        <Button asChild variant="ghost" size="sm">
          <Link href={`/espace/supervision/${agent.id}`}>
            {t("supervision.viewDetails")}
          </Link>
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {!stats
          ? Array.from({ length: 4 }).map((_, index) => (
              <KpiCardSkeleton key={index} />
            ))
          : [
              {
                label: t("supervision.online"),
                value: stats.en_ligne,
                icon: CircleDot,
                tone: "success" as const,
                hint: `${Math.round((stats.en_ligne / Math.max(1, stats.total)) * 100)} %`,
              },
              {
                label: t("supervision.idle"),
                value: stats.inactifs,
                icon: Clock,
                tone: "pending" as const,
              },
              {
                label: t("supervision.offline"),
                value: stats.hors_ligne,
                icon: WifiOff,
                tone: "muted" as const,
              },
              {
                label: t("supervision.actionsToday"),
                value: stats.actions_jour,
                icon: Zap,
                tone: "info" as const,
              },
            ].map((kpi) => <KpiCard key={kpi.label} {...kpi} />)}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t("supervision.hourlyActivity")}</CardTitle>
          <Button variant="outline" size="sm">
            <FileSpreadsheet aria-hidden="true" />
            {t("supervision.exportReport")}
          </Button>
        </CardHeader>
        <CardContent>
          {stats ? (
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={stats.activite_horaire}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="var(--anpe-grey-200)"
                />
                <XAxis dataKey="heure" fontSize={11} tickLine={false} />
                <YAxis fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip />
                <Bar
                  dataKey="actions"
                  fill="var(--anpe-green-700)"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <Skeleton className="h-48" />
          )}
        </CardContent>
      </Card>

      <div className="space-y-4">
        <FilterBar
          params={params}
          onChange={setParams}
          onReset={resetFilters}
          fields={[
            {
              key: "statut",
              label: t("common.status"),
              options: AGENT_STATUSES.map((status) => ({
                value: status,
                label: t(`status.agent.${status}`),
              })),
            },
            {
              key: "region_code",
              label: t("supervision.regionFilter"),
              options: REGIONS.map((region) => ({
                value: region.code,
                label: region.name,
              })),
            },
          ]}
        />

        <DataTable
          columns={columns}
          rows={data?.data ?? []}
          rowKey={(agent) => agent.id}
          meta={data?.meta}
          params={params}
          onParamsChange={setParams}
          isLoading={isPending}
          isError={isError}
          onRetry={() => refetch()}
        />
      </div>
    </div>
  );
}

export { Users };
