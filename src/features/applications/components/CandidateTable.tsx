"use client";

import { useTranslations } from "next-intl";

import { DataTable, type Column } from "@/components/shared/DataTable";
import { FactRow } from "@/components/shared/FactRow";
import { FilterBar } from "@/components/shared/FilterBar";
import {
  ScoreBar,
  ScoreBreakdownList,
} from "@/components/shared/ScoreBadge";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { APPLICATION_STATUSES } from "@/config/statuses";
import type { MatchingCriterion } from "@/config/workflows";
import {
  CandidateDecision,
  hasDecision,
} from "@/features/applications/components/CandidateDecision";
import { useApplications } from "@/features/applications/hooks";
import { formatDate } from "@/lib/format";
import { useListParams } from "@/lib/use-list-params";
import type { Application } from "@/types/applications";

const MIN_SCORES = ["50", "60", "70", "80", "90"];
const ANY = "__any__";

/**
 * U1 — applications with a compatibility score column, a minimum-score filter
 * and a breakdown panel. Used by both the employer and the staff workspace.
 */
export function CandidateTable({
  employerId,
  showOffer = true,
}: {
  employerId?: string;
  showOffer?: boolean;
}) {
  const t = useTranslations();
  const { params, setParams, resetFilters } = useListParams({
    sort: "-score",
  });

  const { data, isPending, isError, refetch } = useApplications({
    ...params,
    filter: { ...params.filter, employeur_id: employerId },
  });

  const rows = data?.data ?? [];
  const selectedId = params.filter?.selected as string | undefined;
  const selected = rows.find((row) => row.id === selectedId);

  const criterionLabels = {
    competences: t("matching.criteria.competences"),
    experience: t("matching.criteria.experience"),
    localisation: t("matching.criteria.localisation"),
    diplome: t("matching.criteria.diplome"),
    disponibilite: t("matching.criteria.disponibilite"),
  } satisfies Record<MatchingCriterion, string>;

  const columns: Column<Application>[] = [
    {
      key: "candidat",
      header: t("employer.candidates"),
      cell: (application) => (
        <div className="min-w-0">
          <p className="truncate font-semibold text-primary-dark">
            {application.demandeur.prenom} {application.demandeur.nom}
          </p>
          <p className="truncate text-xs text-muted-foreground">
            {application.demandeur.metier}
          </p>
        </div>
      ),
    },
    ...(showOffer
      ? [
          {
            key: "offre",
            header: t("seeker.offer"),
            cell: (application: Application) => (
              <span className="text-sm">{application.offre.intitule}</span>
            ),
          },
        ]
      : []),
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
      header: t("matching.score"),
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
          {t("common.details")}
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <FilterBar
        params={params}
        onChange={setParams}
        onReset={resetFilters}
        fields={[
          {
            key: "statut",
            label: t("common.status"),
            options: APPLICATION_STATUSES.map((status) => ({
              value: status,
              label: t(`status.application.${status}`),
            })),
          },
        ]}
      >
        <Select
          value={
            params.filter?.min_score ? String(params.filter.min_score) : ANY
          }
          onValueChange={(value) =>
            setParams({
              filter: {
                ...params.filter,
                min_score: value === ANY ? undefined : value,
              },
            })
          }
        >
          <SelectTrigger
            aria-label={t("employer.minScore")}
            className="w-auto min-w-44 flex-none"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ANY}>
              {t("employer.minScore")} : {t("common.all")}
            </SelectItem>
            {MIN_SCORES.map((score) => (
              <SelectItem key={score} value={score}>
                ≥ {score} %
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </FilterBar>

      {/* Above the table, not under it: pressing Détails on a row
          twenty lines down opened a panel off the bottom of the
          screen, and the page looked as though nothing had happened. */}
      {selected ? (
        <Card>
          <CardHeader>
            <CardTitle>
              {selected.demandeur.prenom} {selected.demandeur.nom}
            </CardTitle>
            <div className="flex items-center gap-2">
              <ScoreBar score={selected.score} />
              <StatusBadge kind="application" status={selected.statut} />
            </div>
          </CardHeader>
          <CardContent className="grid gap-6 lg:grid-cols-2">
            <div>
              <p className="mb-3 text-sm font-bold text-primary-dark">
                {t("matching.score")}
              </p>
              <ScoreBreakdownList
                detail={selected.score_detail}
                labels={criterionLabels}
              />
            </div>
            <dl className="divide-y divide-border-subtle text-sm">
              <FactRow layout="inline" label={t("seeker.offer")} value={selected.offre.intitule} />
              <FactRow layout="inline"
                label={t("employer.location")}
                value={selected.offre.lieu}
              />
              <FactRow layout="inline"
                label={t("seeker.appliedOn")}
                value={formatDate(selected.date_candidature)}
              />
              <FactRow layout="inline"
                label={t("seeker.currentStatus")}
                value={t(`status.application.${selected.statut}`)}
              />
            </dl>
          </CardContent>

          {/* The decision belongs under what it is decided on, so the
              score and the candidate are still on screen when the
              employer chooses. A settled candidature shows nothing. */}
          {hasDecision(selected.statut) ? (
            <div className="border-t border-border-subtle px-5 py-4">
              <CandidateDecision application={selected} />
            </div>
          ) : null}
        </Card>
      ) : null}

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
          setParams({ filter: { ...params.filter, selected: application.id } })
        }
      />

    </div>
  );
}

