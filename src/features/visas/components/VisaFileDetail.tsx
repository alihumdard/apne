"use client";

import {
  Clock,
  Download,
  Eye,
  FileText,
  Globe,
  MessageSquare,
  TriangleAlert,
  User,
} from "lucide-react";
import { useTranslations } from "next-intl";

import { StatusBadge } from "@/components/shared/StatusBadge";
import { Timeline, type TimelineItem } from "@/components/shared/Timeline";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { VISA_STEPS } from "@/config/workflows";
import { daysUntil, formatDate, formatDateTime } from "@/lib/format";
import type { VisaApplication } from "@/types/visas";

/**
 * S16 — work-visa file tracking.
 *
 * The SLA badge is the part the spec describes but never shows on a screen:
 * without it the configured target times are invisible to the user.
 */
export function VisaFileDetail({ visa }: { visa: VisaApplication }) {
  const t = useTranslations();

  const items: TimelineItem[] = visa.etapes.map((step) => {
    const config = VISA_STEPS.find((entry) => entry.key === step.key);
    return {
      key: step.key,
      title: t(`visa.steps.${step.key}`),
      description: config?.automatic
        ? undefined
        : step.commentaire ?? undefined,
      date: step.date ? formatDate(step.date) : undefined,
      state:
        step.etat === "termine"
          ? "done"
          : step.etat === "en_cours"
            ? "current"
            : step.etat === "rejete"
              ? "rejected"
              : "upcoming",
      aside:
        step.etat === "en_cours" ? (
          <SlaBadge
            dueDate={visa.date_reponse_attendue}
            slaDays={step.sla_jours}
          />
        ) : step.sla_jours ? (
          <Badge tone="muted">
            <Clock aria-hidden="true" />
            {step.sla_jours} j
          </Badge>
        ) : undefined,
    };
  });

  const providedDocuments = visa.documents.filter(
    (document) => document.fichier,
  ).length;

  return (
    <div className="space-y-5">
      <Card>
        <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Fact
            icon={FileText}
            label={t("visaFile.fileNumber")}
            value={visa.id}
            mono
          />
          <Fact
            icon={User}
            label={t("visaFile.worker")}
            value={`${visa.travailleur.prenom} ${visa.travailleur.nom}`}
          />
          <Fact
            icon={Globe}
            label={t("visaFile.position")}
            value={visa.poste}
          />
          <div className="flex items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-status-pending-subtle text-status-pending">
              <Clock className="size-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">
                {t("visaFile.currentStatus")}
              </p>
              <StatusBadge kind="visa" status={visa.statut} />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        <Card>
          <CardHeader>
            <CardTitle>
              {t("visaFile.stepsTitle", { count: visa.etapes.length })}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Timeline items={items} />
          </CardContent>
        </Card>

        <div className="space-y-5">
          <Card>
            <CardHeader>
              <CardTitle>{t("visaFile.detailsTitle")}</CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="divide-y divide-border-subtle text-sm">
                <Row label={t("visaFile.fileNumber")} value={visa.id} />
                <Row
                  label={t("visaFile.depositDate")}
                  value={formatDate(visa.date_depot)}
                />
                <Row
                  label={t("visaFile.visaType")}
                  value={t("visaFile.workVisa")}
                />
                <Row
                  label={t("visaFile.contractDuration")}
                  value={t("visaFile.months", { count: visa.duree_mois })}
                />
                <Row
                  label={t("visaFile.nationality")}
                  value={visa.travailleur.nationalite}
                />
              </dl>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>
                <FileText className="size-4" aria-hidden="true" />
                {t("visaFile.documentsTitle", {
                  count: visa.documents.length,
                })}
              </CardTitle>
              <Badge tone={providedDocuments === visa.documents.length ? "success" : "pending"}>
                {t("visaFile.documentsProvided", {
                  provided: providedDocuments,
                  total: visa.documents.length,
                })}
              </Badge>
            </CardHeader>
            <CardContent className="space-y-2">
              {visa.documents.map((document) => (
                <div
                  key={document.id}
                  className="flex items-center justify-between gap-2 rounded-lg border border-border-subtle px-3 py-2"
                >
                  <span className="min-w-0 flex-1 truncate text-sm">
                    {t(`documentTypes.${document.type}`)}
                  </span>
                  <StatusBadge kind="document" status={document.statut} />
                  {document.fichier ? (
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={t("common.view")}
                    >
                      <Eye className="size-4" aria-hidden="true" />
                    </Button>
                  ) : null}
                </div>
              ))}
              <Button variant="outline" className="w-full">
                <Download aria-hidden="true" />
                {t("common.download")}
              </Button>
            </CardContent>
          </Card>

          {visa.commentaires.length ? (
            <Card>
              <CardHeader>
                <CardTitle>
                  <MessageSquare className="size-4" aria-hidden="true" />
                  {t("visaFile.commentsTitle")}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {visa.commentaires.map((comment) => (
                  <div
                    key={comment.id}
                    className="rounded-lg bg-canvas px-3 py-2.5"
                  >
                    <p className="text-xs font-bold text-primary-dark">
                      {comment.auteur} · {formatDateTime(comment.date)}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {comment.message}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          ) : null}
        </div>
      </div>
    </div>
  );
}

/** Remaining days against the step's target, or how far it is overdue. */
function SlaBadge({
  dueDate,
  slaDays,
}: {
  dueDate: string | null;
  slaDays: number | null;
}) {
  const t = useTranslations("visaFile");
  const remaining = daysUntil(dueDate);

  if (remaining === null) {
    return slaDays ? (
      <Badge tone="muted">
        <Clock aria-hidden="true" />
        {slaDays} j
      </Badge>
    ) : null;
  }

  if (remaining < 0) {
    return (
      <Badge tone="danger">
        <TriangleAlert aria-hidden="true" />
        {t("overdue", { days: Math.abs(remaining) })}
      </Badge>
    );
  }

  return (
    <Badge tone="pending">
      <Clock aria-hidden="true" />
      {t("daysRemaining", { days: remaining })}
    </Badge>
  );
}

function Fact({
  icon: Icon,
  label,
  value,
  mono,
}: {
  icon: typeof FileText;
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary-subtle text-primary">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p
          className={`truncate font-bold text-primary-dark ${mono ? "font-mono text-sm" : ""}`}
        >
          {value}
        </p>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-2 py-2">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-semibold text-primary-dark">{value}</dd>
    </div>
  );
}
