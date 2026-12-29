"use client";

import {
  BriefcaseBusiness,
  Building2,
  FileSpreadsheet,
  FileText,
  Gauge,
  Globe,
  Handshake,
  IdCard,
  Plus,
  ShieldAlert,
  Sparkles,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { EmptyState } from "@/components/shared/EmptyState";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { KpiCard, KpiCardSkeleton } from "@/components/shared/KpiCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { REGIONS } from "@/config/roles";
import { useDashboardStats } from "@/features/stats/hooks";
import { formatNumber } from "@/lib/format";
import { useListParams } from "@/lib/use-list-params";
import { exportService, type ExportFormat } from "@/services/exports";

const ALL = "__all__";

/**
 * U3 — staff dashboard with region and period filters, exports and quick
 * actions. No procurement or stock entries, per the Version 1 exclusions.
 *
 * Chart colours come from the CSS custom properties so the palette stays in
 * one place; Recharts needs literal values rather than Tailwind classes.
 */
const CHART_COLORS = [
  "var(--anpe-green-700)",
  "var(--anpe-orange-500)",
  "var(--anpe-blue-500)",
  "var(--anpe-green-900)",
  "var(--anpe-orange-600)",
  "var(--anpe-grey-400)",
];

export function StaffDashboard() {
  const t = useTranslations();
  const { params, setParams } = useListParams();
  const { data, isPending, isError } = useDashboardStats(params);

  const stats = data?.data;
  const region = params.filter?.region_code as string | undefined;

  /**
   * §12 asks that the indicators be exportable, and the server is what
   * builds them: it holds the whole dataset behind these dozen tiles and
   * applies §5.2's regional scope itself. A file assembled here could only
   * ever repeat the numbers already on screen.
   */
  const [exporting, setExporting] = useState<ExportFormat | null>(null);
  const [exportError, setExportError] = useState(false);

  const runExport = async (format: ExportFormat) => {
    setExportError(false);
    setExporting(format);
    try {
      await exportService.download("statistiques", format, region);
    } catch {
      setExportError(true);
    } finally {
      setExporting(null);
    }
  };

  const quickActions = [
    { href: "/espace/demandeurs", icon: Plus, label: t("staff.actionNewRegistration") },
    { href: "/employeur/offres/nouvelle", icon: BriefcaseBusiness, label: t("staff.actionPublishOffer") },
    { href: "/espace/cartes", icon: IdCard, label: t("staff.actionGenerateCard") },
    { href: "/espace/visas", icon: Globe, label: t("staff.actionProcessVisa") },
    { href: "/espace/supervision", icon: Gauge, label: t("staff.actionSupervision") },
    { href: "/espace/statistiques", icon: Sparkles, label: t("staff.actionStatistics") },
  ];

  if (isError) {
    return (
      <EmptyState
        icon={ShieldAlert}
        title={t("staff.statsForbidden")}
      />
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border-subtle bg-surface p-3">
        <div className="flex flex-wrap items-center gap-3">
          <Select
            value={region ?? ALL}
            onValueChange={(value) =>
              setParams({
                filter: {
                  ...params.filter,
                  region_code: value === ALL ? undefined : value,
                },
              })
            }
          >
            <SelectTrigger
              aria-label={t("common.region")}
              className="w-auto min-w-48"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL}>{t("staff.allRegions")}</SelectItem>
              {REGIONS.map((item) => (
                <SelectItem key={item.code} value={item.code}>
                  {item.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={(params.filter?.periode as string) ?? "annee"}
            onValueChange={(value) =>
              setParams({ filter: { ...params.filter, periode: value } })
            }
          >
            <SelectTrigger
              aria-label={t("common.period")}
              className="w-auto min-w-44"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="annee">{t("staff.periodThisYear")}</SelectItem>
              <SelectItem value="mois">{t("staff.periodThisMonth")}</SelectItem>
              <SelectItem value="semaine">
                {t("staff.periodThisWeek")}
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col items-start gap-1">
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => void runExport("csv")}
              disabled={!stats || exporting !== null}
            >
              <FileSpreadsheet aria-hidden="true" />
              {exporting === "csv"
                ? t("common.exporting")
                : t("common.exportExcel")}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => void runExport("pdf")}
              disabled={!stats || exporting !== null}
            >
              <FileText aria-hidden="true" />
              {exporting === "pdf"
                ? t("common.exporting")
                : t("common.exportPdf")}
            </Button>
          </div>
          {exportError ? (
            <p role="alert" className="text-xs text-status-danger">
              {t("common.exportError")}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {isPending || !stats
          ? Array.from({ length: 4 }).map((_, index) => (
              <KpiCardSkeleton key={index} />
            ))
          : [
              {
                label: t("staff.kpiSeekers"),
                value: formatNumber(stats.demandeurs),
                icon: Users,
                tone: "success" as const,
                hint: `${stats.demandeurs_valides} validés`,
              },
              {
                label: t("staff.kpiEmployers"),
                value: formatNumber(stats.employeurs),
                icon: Building2,
                tone: "info" as const,
              },
              {
                label: t("staff.kpiOffers"),
                value: formatNumber(stats.offres),
                icon: BriefcaseBusiness,
                tone: "pending" as const,
                hint: `${stats.offres_en_attente} en attente`,
              },
              {
                label: t("staff.kpiPlacements"),
                value: formatNumber(stats.placements),
                icon: Handshake,
                tone: "muted" as const,
              },
            ].map((kpi) => <KpiCard key={kpi.label} {...kpi} />)}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>{t("staff.registrationTrend")}</CardTitle>
          </CardHeader>
          <CardContent>
            {stats ? (
              <ResponsiveContainer width="100%" height={240}>
                <LineChart data={stats.inscriptions_par_mois}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="var(--anpe-grey-200)"
                  />
                  <XAxis dataKey="mois" fontSize={11} tickLine={false} />
                  <YAxis fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="total"
                    stroke="var(--anpe-green-700)"
                    strokeWidth={2.5}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <Skeleton className="h-60" />
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t("staff.offersBySector")}</CardTitle>
          </CardHeader>
          <CardContent>
            {stats ? (
              <ResponsiveContainer width="100%" height={240}>
                <PieChart>
                  <Pie
                    data={stats.offres_par_secteur.slice(0, 6)}
                    dataKey="total"
                    nameKey="secteur"
                    innerRadius={48}
                    outerRadius={84}
                    paddingAngle={2}
                  >
                    {stats.offres_par_secteur.slice(0, 6).map((entry, index) => (
                      <Cell
                        key={entry.secteur}
                        fill={CHART_COLORS[index % CHART_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value, name) => [
                      value,
                      t(`sectors.${String(name)}`),
                    ]}
                  />
                  <Legend
                    formatter={(value) => t(`sectors.${String(value)}`)}
                    wrapperStyle={{ fontSize: 11 }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <Skeleton className="h-60" />
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t("staff.activityByRegion")}</CardTitle>
        </CardHeader>
        <CardContent>
          {stats ? (
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={stats.activite_par_region}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="var(--anpe-grey-200)"
                />
                <XAxis dataKey="region" fontSize={11} tickLine={false} />
                <YAxis fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar
                  dataKey="demandeurs"
                  name={t("staff.kpiSeekers")}
                  fill="var(--anpe-green-700)"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="offres"
                  name={t("staff.kpiOffers")}
                  fill="var(--anpe-orange-500)"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <Skeleton className="h-64" />
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t("staff.quickActions")}</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.href}
                href={action.href}
                className="flex flex-col items-center gap-2 rounded-xl border border-border-subtle p-4 text-center transition-colors hover:bg-canvas focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              >
                <span className="flex size-10 items-center justify-center rounded-lg bg-primary-subtle text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold text-primary-dark">
                  {action.label}
                </span>
              </Link>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
