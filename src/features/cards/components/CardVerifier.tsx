"use client";

import {
  AlertCircle,
  CreditCard,
  QrCode,
  Search,
  CheckCircle2,
  Loader2,
  PauseCircle,
  ScanLine,
  ShieldAlert,
  XCircle,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatDate } from "@/lib/format";
import { cardsService } from "@/services/cards";
import type { CardVerification } from "@/types/cards";

const SAMPLE_NUMBER = "ANPE-NE-2026-000123";

/**
 * S03 — public card verification.
 *
 * Shows valid, suspended, revoked and not-found states. The response carries
 * no personal data beyond the holder's first name and surname initial.
 */
export function CardVerifier({ initialToken }: { initialToken?: string }) {
  const t = useTranslations("verification");
  const tc = useTranslations("publicPages");
  const [value, setValue] = useState(initialToken ?? "");
  const [result, setResult] = useState<CardVerification | null>(null);
  const [isPending, setPending] = useState(false);

  const verify = useCallback(async (candidate: string) => {
    const trimmed = candidate.trim();
    if (!trimmed) return;

    setPending(true);
    try {
      const response = await cardsService.verify(trimmed);
      setResult(response.data);
    } catch {
      setResult({ found: false, numero: trimmed });
    } finally {
      setPending(false);
    }
  }, []);

  // A scanned QR arrives as a token in the URL, so verify it on arrival
  // rather than making the holder press a button they did not ask for.
  const scanned = useRef(false);
  useEffect(() => {
    if (!initialToken || scanned.current) return;
    scanned.current = true;
    void verify(initialToken);
  }, [initialToken, verify]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void verify(value);
  }

  return (
    <div className="space-y-5">
      <div className="rounded-2xl bg-surface p-5 shadow-[0_2px_6px_rgba(0,0,0,0.06),0_18px_40px_-20px_rgba(0,0,0,0.25)] sm:p-7">
        {/* Both routes to a verification, as the design presents them. The
            QR side is a legend rather than a control: a printed code opens
            this page already verified, so there is nothing to press. */}
        <div className="grid gap-3 sm:grid-cols-2">
          <p className="flex items-center justify-center gap-2.5 rounded-xl bg-primary px-4 py-3.5 text-sm font-bold text-primary-foreground">
            <QrCode className="size-5 shrink-0" strokeWidth={1.8} aria-hidden="true" />
            {tc("cardTabQr")}
          </p>
          <p className="flex items-center justify-center gap-2.5 rounded-xl bg-status-success-subtle px-4 py-3.5 text-sm font-bold text-primary-dark">
            <CreditCard className="size-5 shrink-0" strokeWidth={1.8} aria-hidden="true" />
            {tc("cardTabNumber")}
          </p>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center sm:gap-7">
          <span
            className="mx-auto flex size-32 items-center justify-center rounded-2xl bg-status-success-subtle text-status-success sm:mx-0"
            aria-hidden="true"
          >
            <QrCode className="size-16" strokeWidth={1.4} />
          </span>

          <div className="min-w-0 sm:border-l sm:border-border sm:pl-7">
            <h3 className="text-lg font-extrabold text-balance text-primary">
              {tc("cardScanTitle")}
            </h3>
            <p className="mt-2 text-sm leading-6 text-foreground/75">
              {tc("cardScanText")}
            </p>
            <p className="mt-3 flex items-start gap-2 text-sm leading-6 text-muted-foreground">
              <ScanLine className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {tc("cardScanHint")}
            </p>
          </div>
        </div>

        <div className="my-6 flex items-center gap-4" aria-hidden="true">
          <span className="h-px flex-1 bg-border" />
          <span className="text-sm font-bold text-muted-foreground">
            {tc("cardOr")}
          </span>
          <span className="h-px flex-1 bg-border" />
        </div>

        <form onSubmit={onSubmit}>
          <Label htmlFor="card-number">{t("numberLabel")}</Label>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <div className="relative min-w-0 flex-1">
              <CreditCard
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                id="card-number"
                value={value}
                onChange={(event) => setValue(event.target.value)}
                placeholder={t("numberPlaceholder")}
                className="pl-9 font-mono"
                autoComplete="off"
              />
            </div>

            <Button
              type="submit"
              variant="accent"
              className="shrink-0 px-7"
              disabled={isPending}
            >
              {isPending ? (
                <Loader2 className="animate-spin" aria-hidden="true" />
              ) : (
                <Search aria-hidden="true" />
              )}
              {t("submit")}
            </Button>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="mt-2"
            onClick={() => setValue(SAMPLE_NUMBER)}
          >
            {t("tryExample")}
          </Button>
        </form>
      </div>

      {result ? <VerificationResult result={result} /> : null}

      <p className="flex items-start gap-2 rounded-lg bg-status-info-subtle px-4 py-3 text-sm text-status-info">
        <ShieldAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        {t("privacyNotice")}
      </p>
    </div>
  );
}

function VerificationResult({ result }: { result: CardVerification }) {
  const t = useTranslations("verification");

  if (!result.found) {
    return (
      <ResultPanel
        tone="danger"
        icon={XCircle}
        title={t("invalidTitle")}
        text={t("invalidText")}
        rows={[{ label: t("enteredNumber"), value: result.numero }]}
      />
    );
  }

  // A document, not a card: the response carries what the paper is, and
  // no card status to key the presentation on.
  if (result.kind === "document") {
    const label = t.has(`docType_${result.type}`)
      ? t(`docType_${result.type}`)
      : result.type;

    return (
      <ResultPanel
        tone="success"
        icon={CheckCircle2}
        title={t("documentTitle")}
        text={t("documentText")}
        rows={[
          { label: t("documentType"), value: label },
          { label: t("documentReference"), value: result.reference },
          { label: t("documentDate"), value: formatDate(result.date) },
        ]}
      />
    );
  }

  const presentation = {
    active: {
      tone: "success" as const,
      icon: CheckCircle2,
      title: t("validTitle"),
      text: t("validText"),
    },
    suspendue: {
      tone: "pending" as const,
      icon: PauseCircle,
      title: t("suspendedTitle"),
      text: t("suspendedText"),
    },
    revoquee: {
      tone: "danger" as const,
      icon: AlertCircle,
      title: t("revokedTitle"),
      text: t("revokedText"),
    },
  }[result.statut];

  const rows = [
    { label: t("number"), value: result.numero },
    { label: t("holder"), value: result.titulaire },
    { label: t("regionLabel"), value: result.region },
    { label: t("validUntil"), value: formatDate(result.date_expiration) },
    ...(result.motif ? [{ label: t("reason"), value: result.motif }] : []),
  ];

  return (
    <ResultPanel
      tone={presentation.tone}
      icon={presentation.icon}
      title={presentation.title}
      text={presentation.text}
      rows={rows}
    />
  );
}

const TONE_STYLES = {
  success: "border-status-success/30 bg-status-success-subtle text-status-success",
  pending: "border-status-pending/30 bg-status-pending-subtle text-status-pending",
  danger: "border-status-danger/30 bg-status-danger-subtle text-status-danger",
} as const;

function ResultPanel({
  tone,
  icon: Icon,
  title,
  text,
  rows,
}: {
  tone: keyof typeof TONE_STYLES;
  icon: typeof CheckCircle2;
  title: string;
  text: string;
  rows: readonly { label: string; value: string }[];
}) {
  return (
    <Card role="status">
      <div
        className={`flex items-center gap-3 border-b px-5 py-4 ${TONE_STYLES[tone]}`}
      >
        <Icon className="size-6 shrink-0" aria-hidden="true" />
        <div>
          <p className="font-bold">{title}</p>
          <p className="text-sm opacity-90">{text}</p>
        </div>
      </div>
      <CardContent>
        <dl className="divide-y divide-border-subtle">
          {rows.map((row) => (
            <div
              key={row.label}
              className="flex flex-wrap items-center justify-between gap-2 py-2.5"
            >
              <dt className="text-sm text-muted-foreground">{row.label}</dt>
              <dd className="text-sm font-bold text-primary-dark">
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  );
}
