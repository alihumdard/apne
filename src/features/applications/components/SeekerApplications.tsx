"use client";

import { CalendarCheck, MapPin, Video } from "lucide-react";
import { useTranslations } from "next-intl";

import { DataTable, type Column } from "@/components/shared/DataTable";
import { ScoreBar } from "@/components/shared/ScoreBadge";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Timeline, type TimelineItem } from "@/components/shared/Timeline";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { APPLICATION_STATUSES } from "@/config/statuses";
import { useApplications } from "@/features/applications/hooks";
import { useCurrentJobSeeker } from "@/features/jobSeekers/hooks";
import { formatDate, formatDateTime } from "@/lib/format";
import { useListParams } from "@/lib/use-list-params";
import { cn } from "@/lib/utils";
import type { Application } from "@/types/applications";

const TABS = [
  { key: "all", statut: undefined },
  { key: "inProgress", statut: "recue" },
  { key: "interview", statut: "entretien" },
  { key: "selected", statut: "retenue" },
  { key: "rejected", statut: "rejetee" },
] as const;

/** S10 — the job seeker's applications, with an expandable detail panel. */
export function SeekerApplications() {
  const t = useTranslations();
  const { data: me } = useCurrentJobSeeker();
  const seekerId = me?.data.id;

  const { params, setParams, resetFilters } = useListParams();
  const { data, isPending, isError, refetch } = useApplications({
    ...params,
    filter: { ...params.filter, demandeur_id: seekerId },
  });

  const rows = data?.data ?? [];
  const selectedId = params.filter?.selected as string | undefined;
  const selected = rows.find((row) => row.id === selectedId) ?? rows[0];

  const activeStatus = params.filter?.statut;

  const columns: Column<Application>[] = [
    {
      key: "offre",
      header: t("seeker.offer"),
      cell: (application) => (
        <div className="min-w-0">
          <p className="truncate font-semibold text-primary-dark">
            {application.offre.intitule}
          </p>
          <p className="truncate text-xs text-muted-foreground">
            {application.offre.employeur.raison_sociale}
          </p>
        </div>
      ),
    },
    {
      key: "date_candidature",
      header: t("seeker.appliedOn"),
      sortable: true,
      cell: (application) => (
        <span className="text-sm whitespace-nowrap">
          {formatDate(application.date_candidature)}
        </span>
      ),
    },
    {
      key: "score",
      header: t("seeker.score"),
      sortable: true,
      cell: (application) => <ScoreBar score={application.score} />,
    },
    {
      key: "statut",
      header: t("common.status"),
      cell: (application) => (
        <StatusBadge kind="application" status={application.statut} />
      ),
    },
    {
      key: "actions",
      header: t("common.actions"),
      className: "text-right",
      headerClassName: "text-right",
      cell: (application) => (
        <Button
          variant="ghost"
          size="sm"
          onClick={() =>
            setParams({
              filter: { ...params.filter, selected: application.id },
            })
          }
        >
          {t("seeker.viewDetail")}
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <div role="tablist" className="flex flex-wrap gap-2">
        {TABS.map((tab) => {
          const isActive = (activeStatus ?? undefined) === tab.statut;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() =>
                setParams({
                  filter: { ...params.filter, statut: tab.statut, selected: undefined },
                })
              }
              className={cn(
                "h-10 rounded-lg px-4 text-sm font-semibold transition-colors",
                "focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "bg-surface text-muted-foreground hover:bg-canvas",
              )}
            >
              {t(
                `seeker.tab${tab.key.charAt(0).toUpperCase()}${tab.key.slice(1)}`,
              )}
            </button>
          );
        })}
      </div>

      <DataTable
        columns={columns}
        rows={rows}
        rowKey={(application) => application.id}
        meta={data?.meta}
        params={params}
        onParamsChange={setParams}
        isLoading={isPending}
        isError={isError}
        onRetry={() => refetch()}
        selectedKey={selected?.id}
        onRowClick={(application) =>
          setParams({
            filter: { ...params.filter, selected: application.id },
          })
        }
        emptyTitle={t("table.noResults")}
        emptyDescription={t("table.noResultsHint")}
      />

      {selected ? <ApplicationDetail application={selected} /> : null}

      {Object.keys(params.filter ?? {}).length > 0 ? (
        <Button variant="ghost" size="sm" onClick={resetFilters}>
          {t("common.resetFilters")}
        </Button>
      ) : null}
    </div>
  );
}

/** Progress and interview details for the selected application. */
function ApplicationDetail({ application }: { application: Application }) {
  const t = useTranslations();

  const flow = APPLICATION_STATUSES.filter((status) => status !== "rejetee");
  const currentIndex = flow.indexOf(
    application.statut === "rejetee" ? "entretien" : application.statut,
  );

  const items: TimelineItem[] = flow.map((status, index) => {
    const event = application.historique.find(
      (entry) => entry.statut === status,
    );
    return {
      key: status,
      title: t(`status.application.${status}`),
      date: event ? formatDate(event.date) : undefined,
      state:
        index < currentIndex
          ? "done"
          : index === currentIndex
            ? application.statut === "rejetee"
              ? "rejected"
              : "current"
            : "upcoming",
    };
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>{application.offre.intitule}</CardTitle>
        <StatusBadge kind="application" status={application.statut} />
      </CardHeader>
      <CardContent className="grid gap-6 lg:grid-cols-2">
        <div>
          <Timeline items={items} />
        </div>

        <div className="space-y-4">
          <dl className="divide-y divide-border-subtle text-sm">
            <Row
              label={t("seeker.appliedOn")}
              value={formatDate(application.date_candidature)}
            />
            <Row
              label={t("seeker.matchScore")}
              value={`${application.score} %`}
            />
            <Row
              label={t("seeker.currentStatus")}
              value={t(`status.application.${application.statut}`)}
            />
          </dl>

          {application.entretien ? (
            <div className="rounded-lg border border-status-pending/30 bg-status-pending-subtle p-4">
              <p className="flex items-center gap-2 text-sm font-bold text-status-pending">
                <CalendarCheck className="size-4" aria-hidden="true" />
                {t("seeker.interviewScheduled")}
              </p>
              <dl className="mt-3 space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <dt className="sr-only">{t("seeker.interviewDate")}</dt>
                  <dd className="font-semibold text-primary-dark">
                    {formatDateTime(application.entretien.date)}
                  </dd>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="size-4 shrink-0" aria-hidden="true" />
                  <dt className="sr-only">{t("seeker.interviewPlace")}</dt>
                  <dd>{application.entretien.lieu}</dd>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Video className="size-4 shrink-0" aria-hidden="true" />
                  <dt className="sr-only">{t("seeker.interviewType")}</dt>
                  <dd>
                    {application.entretien.type === "presentiel"
                      ? t("seeker.interviewPresentiel")
                      : t("seeker.interviewRemote")}
                  </dd>
                </div>
              </dl>
            </div>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-2 py-2">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-semibold text-primary-dark">{value}</dd>
    </div>
  );
}
