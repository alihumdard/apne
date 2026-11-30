"use client";

import {
  AlertCircle,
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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
    <div className="grid gap-5 lg:grid-cols-[minmax(0,360px)_1fr]">
      <Card className="h-fit">
        <CardHeader>
          <CardTitle>
            <ScanLine className="size-4" aria-hidden="true" />
            {t("formTitle")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="card-number">{t("numberLabel")}</Label>
              <Input
                id="card-number"
                value={value}
                onChange={(event) => setValue(event.target.value)}
                placeholder={t("numberPlaceholder")}
                className="font-mono"
                autoComplete="off"
              />
            </div>

            <Button type="submit" className="w-full" disabled={isPending}>
              {isPending ? (
                <Loader2 className="animate-spin" aria-hidden="true" />
              ) : (
                <ScanLine aria-hidden="true" />
              )}
              {t("submit")}
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="w-full"
              onClick={() => setValue(SAMPLE_NUMBER)}
            >
              {t("tryExample")}
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {result ? <VerificationResult result={result} /> : null}

        <p className="flex items-start gap-2 rounded-lg bg-status-info-subtle px-4 py-3 text-sm text-status-info">
          <ShieldAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {t("privacyNotice")}
        </p>
      </div>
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
