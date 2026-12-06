"use client";

import { Copy, KeyRound, Printer, Send, UserPlus, Users } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { DataTable, type Column } from "@/components/shared/DataTable";
import { FilterBar } from "@/components/shared/FilterBar";
import { KpiCard } from "@/components/shared/KpiCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { REGIONS, ROLES } from "@/config/roles";
import { ACTIVATION_CODE_VALIDITY_DAYS } from "@/config/workflows";
import { useStaffAccounts, useStaffSummary } from "@/features/admin/hooks";
import { formatDate } from "@/lib/format";
import { useListParams } from "@/lib/use-list-params";
import type { StaffAccount } from "@/mocks/handlers/admin";

/** S20 — staff accounts and activation codes. */
export function StaffAccounts() {
  const t = useTranslations();
  const { params, setParams, resetFilters } = useListParams();
  const { data, isPending, isError, refetch } = useStaffAccounts(params);
  const { data: summary } = useStaffSummary();
  const [copied, setCopied] = useState(false);

  const code = summary?.data.dernier_code ?? "";

  const columns: Column<StaffAccount>[] = [
    {
      key: "nom",
      header: t("common.name"),
      cell: (account) => (
        <div className="min-w-0">
          <p className="truncate font-semibold text-primary-dark">
            {account.prenom} {account.nom}
          </p>
          <p className="truncate text-xs text-muted-foreground">
            {account.email}
          </p>
        </div>
      ),
    },
    {
      key: "role",
      header: t("common.role"),
      cell: (account) => (
        <Badge tone="primary">{t(`roles.${account.role}`)}</Badge>
      ),
    },
    {
      key: "region",
      header: t("common.region"),
      cell: (account) => (
        <span className="text-sm">
          {REGIONS.find((region) => region.code === account.region_code)?.name}
        </span>
      ),
    },
    {
      key: "bureau",
      header: t("common.office"),
      cell: (account) => <span className="text-sm">{account.bureau}</span>,
    },
    {
      key: "statut",
      header: t("common.status"),
      cell: (account) => (
        <Badge
          tone={
            account.statut === "actif"
              ? "success"
              : account.statut === "en_attente_activation"
                ? "pending"
                : "muted"
          }
        >
          {t(`status.account.${account.statut}`)}
        </Badge>
      ),
    },
    {
      key: "code",
      header: t("admin.codeExpires"),
      cell: (account) => (
        <span className="text-sm whitespace-nowrap">
          {account.code_expire_le ? formatDate(account.code_expire_le) : "—"}
        </span>
      ),
    },
    {
      key: "actions",
      header: t("common.actions"),
      className: "text-right",
      headerClassName: "text-right",
      cell: (account) => (
        <div className="flex justify-end gap-1">
          {account.statut === "en_attente_activation" ? (
            <Button variant="ghost" size="sm">
              <Send aria-hidden="true" />
              {t("admin.resendCode")}
            </Button>
          ) : null}
          <Button variant="ghost" size="sm" className="text-status-danger">
            {t("admin.disableAccount")}
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label={t("admin.agentAccounts")}
          value={summary?.data.total ?? 0}
          icon={Users}
          tone="info"
        />
        <KpiCard
          label={t("admin.activeAccounts")}
          value={summary?.data.actifs ?? 0}
          icon={Users}
          tone="success"
        />
        <KpiCard
          label={t("admin.pendingActivation")}
          value={summary?.data.en_attente ?? 0}
          icon={KeyRound}
          tone="pending"
        />
        <KpiCard
          label={t("admin.disabled")}
          value={summary?.data.desactives ?? 0}
          icon={Users}
          tone="muted"
        />
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-4">
          <FilterBar
            params={params}
            onChange={setParams}
            onReset={resetFilters}
            fields={[
              {
                key: "role",
                label: t("common.role"),
                options: ROLES.map((role) => ({
                  value: role,
                  label: t(`roles.${role}`),
                })),
              },
              {
                key: "region_code",
                label: t("common.region"),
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
            rowKey={(account) => account.id}
            meta={data?.meta}
            params={params}
            onParamsChange={setParams}
            isLoading={isPending}
            isError={isError}
            onRetry={() => refetch()}
          />
        </div>

        <Card className="h-fit">
          <CardHeader>
            <CardTitle>
              <UserPlus className="size-4" aria-hidden="true" />
              {t("admin.newAgent")}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg border border-border-subtle p-4 text-center">
              <p className="text-xs font-semibold text-muted-foreground">
                {t("admin.generatedCode")}
              </p>
              <p className="mt-2 font-mono text-2xl font-extrabold tracking-widest text-primary">
                {code}
              </p>
              <Button
                variant="outline"
                size="sm"
                className="mt-3"
                onClick={() => {
                  navigator.clipboard?.writeText(code).catch(() => {});
                  setCopied(true);
                }}
              >
                <Copy aria-hidden="true" />
                {copied ? t("admin.codeCopied") : t("admin.copyCode")}
              </Button>
            </div>

            <p className="text-xs text-muted-foreground">
              {t("admin.singleUseCode", {
                days: ACTIVATION_CODE_VALIDITY_DAYS,
              })}
            </p>

            <div className="grid gap-2">
              <Button variant="outline">
                <Printer aria-hidden="true" />
                {t("common.print")}
              </Button>
              <Button variant="outline">
                <Send aria-hidden="true" />
                {t("common.sendByEmail")}
              </Button>
              <Button variant="accent">
                <UserPlus aria-hidden="true" />
                {t("admin.createAccount")}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
