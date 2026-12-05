"use client";

import { QRCodeSVG } from "qrcode.react";
import {
  CalendarDays,
  Download,
  Info,
  Loader2,
  MapPin,
  Printer,
  QrCode,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { apiDownload } from "@/lib/api/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { REGIONS } from "@/config/roles";
import { siteSettings } from "@/config/settings";
import { formatDate } from "@/lib/format";
import type { AnpeCard } from "@/types/cards";

/**
 * S11 — the job seeker's ANPE card, front and back.
 *
 * Version 1 is QR only: the code points at the public verification page, so a
 * scan confirms validity without exposing personal data.
 */
export function AnpeCardView({ card }: { card: AnpeCard }) {
  const t = useTranslations("seeker");
  const region = REGIONS.find((item) => item.code === card.region_code);
  const [isDownloading, setDownloading] = useState(false);

  // The API answers 401 without the bearer token, which a plain link
  // cannot carry, so the file is fetched and saved from memory.
  const download = async () => {
    setDownloading(true);
    try {
      await apiDownload(
        `/cards/${encodeURIComponent(card.id)}/pdf`,
        `${card.id}.pdf`,
      );
    } finally {
      setDownloading(false);
    }
  };
  const verifyUrl = `https://anpe.exemple.ne/verification?n=${card.id}`;

  return (
    <div className="space-y-5">
      <Card>
        <CardContent className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-muted-foreground">
              {t("cardStatus")}
            </span>
            <StatusBadge kind="card" status={card.statut} />
          </div>
          <p className="min-w-0 flex-1 text-sm text-muted-foreground">
            {t("cardValidMessage")}
          </p>
          <div className="flex flex-wrap gap-2">
            <Button variant="accent" onClick={download} disabled={isDownloading}>
              {isDownloading ? (
                <Loader2 className="animate-spin" aria-hidden="true" />
              ) : (
                <Download aria-hidden="true" />
              )}
              {t("downloadCard")}
            </Button>
            <Button variant="outline" onClick={() => window.print()}>
              <Printer aria-hidden="true" />
              {t("printCard")}
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-5 lg:grid-cols-2">
        <figure className="space-y-2">
          <figcaption className="text-center text-xs font-semibold text-muted-foreground">
            {t("cardFront")}
          </figcaption>
          <div className="overflow-hidden rounded-xl border border-border shadow-sm">
            <div className="flex items-center justify-between bg-primary-dark px-4 py-2.5 text-primary-foreground">
              <span className="text-sm font-extrabold">
                {siteSettings.agencyShortName}
              </span>
              <span className="text-[11px] font-semibold uppercase">
                Carte ANPE
              </span>
            </div>
            <div className="flex gap-4 bg-surface p-4">
              <div
                className="size-20 shrink-0 rounded-lg bg-canvas"
                aria-hidden="true"
              />
              <dl className="min-w-0 flex-1 space-y-1.5 text-xs">
                <div>
                  <dt className="text-muted-foreground">{t("cardNumber")}</dt>
                  <dd className="font-mono font-bold text-primary-dark">
                    {card.id}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">{t("cardName")}</dt>
                  <dd className="font-bold text-primary-dark">
                    {card.prenom} {card.nom}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">{t("cardType")}</dt>
                  <dd className="font-semibold">Demandeur d&apos;emploi</dd>
                </div>
              </dl>
              <QRCodeSVG
                value={verifyUrl}
                size={76}
                className="shrink-0"
                aria-label={t("cardScanHint")}
              />
            </div>
          </div>
        </figure>

        <figure className="space-y-2">
          <figcaption className="text-center text-xs font-semibold text-muted-foreground">
            {t("cardBack")}
          </figcaption>
          <div className="overflow-hidden rounded-xl border border-border shadow-sm">
            <div className="flex items-center justify-between bg-primary-dark px-4 py-2.5 text-primary-foreground">
              <span className="text-sm font-extrabold">
                {siteSettings.agencyShortName}
              </span>
              <span className="text-[11px]">{siteSettings.agencyTagline}</span>
            </div>
            <div className="space-y-3 bg-surface p-4 text-xs">
              <div className="flex items-center gap-2">
                <CalendarDays
                  className="size-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-muted-foreground">{t("cardValidity")}</p>
                  <p className="font-bold text-primary-dark">
                    {formatDate(card.date_expiration)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <MapPin
                  className="size-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-muted-foreground">{t("cardRegion")}</p>
                  <p className="font-bold text-primary-dark">{region?.name}</p>
                </div>
              </div>
              <p className="flex items-center gap-2 rounded-md bg-primary-subtle px-2.5 py-2 text-primary">
                <QrCode className="size-4 shrink-0" aria-hidden="true" />
                {t("cardScanHint")}
              </p>
            </div>
          </div>
        </figure>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            <Info className="size-4" aria-hidden="true" />
            {t("cardQrTitle")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-6 text-muted-foreground">
            {t("cardQrText")}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
