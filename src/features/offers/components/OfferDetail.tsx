import {
  Building2,
  CalendarClock,
  CalendarDays,
  Check,
  FileText,
  GraduationCap,
  Globe,
  ListChecks,
  MapPin,
  Phone,
  Send,
  UserCheck,
  Users,
} from "lucide-react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { OfferCard } from "@/features/offers/components/OfferCard";
import { formatDate, formatSalaryRange } from "@/lib/format";
import type { JobOffer } from "@/types/offers";

/**
 * S02 — full offer view.
 *
 * A Server Component: the content is the same for everyone, so it prerenders
 * and stays fast on a slow connection.
 */
export async function OfferDetail({
  offer,
  similar,
}: {
  offer: JobOffer;
  similar: readonly JobOffer[];
}) {
  const t = await getTranslations();

  const facts = [
    {
      icon: GraduationCap,
      label: t("offers.educationLevel"),
      value: t(`educationLevels.${offer.niveau_etudes}`),
    },
    {
      icon: UserCheck,
      label: t("offers.experience"),
      value: t(`experienceLevels.${offer.experience}`),
    },
    {
      icon: Users,
      label: t("offers.positions"),
      value: String(offer.nombre_postes).padStart(2, "0"),
    },
    {
      icon: FileText,
      label: t("common.sector"),
      value: t(`sectors.${offer.secteur}`),
    },
  ];

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div className="space-y-5">
        <Card>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="text-xl font-extrabold text-primary-dark">
                  {offer.intitule}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {offer.employeur.raison_sociale}
                </p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <Badge tone="muted">{offer.id}</Badge>
                <StatusBadge kind="offer" status={offer.statut} />
              </div>
            </div>

            <dl className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border-subtle pt-4 text-sm">
              <Fact icon={MapPin} label={t("offers.location")}>
                {offer.lieu}
              </Fact>
              <Fact icon={FileText} label={t("offers.contractType")}>
                {t(`contractTypes.${offer.type_contrat}`)}
              </Fact>
              <Fact icon={CalendarDays} label={t("offers.salary")}>
                {formatSalaryRange(
                  offer.salaire_min,
                  offer.salaire_max,
                  t("offers.negotiable"),
                )}
              </Fact>
              {offer.date_limite ? (
                <Fact icon={CalendarClock} label={t("offers.deadline")}>
                  <span className="font-bold text-status-danger">
                    {formatDate(offer.date_limite)}
                  </span>
                </Fact>
              ) : null}
            </dl>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>
              <FileText className="size-4" aria-hidden="true" />
              {t("offers.description")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-6 text-foreground">
              {offer.description}
            </p>
          </CardContent>
        </Card>

        <div className="grid gap-5 md:grid-cols-2">
          <BulletCard
            title={t("offers.missions")}
            icon={ListChecks}
            items={offer.missions}
          />
          <BulletCard
            title={t("offers.profile")}
            icon={UserCheck}
            items={offer.profil_recherche}
          />
        </div>

        <Card>
          <CardHeader>
            <CardTitle>{t("offers.skills")}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {offer.competences_requises.map((skill) => (
              <Badge key={skill} tone="primary">
                {skill}
              </Badge>
            ))}
          </CardContent>
        </Card>

        <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((fact) => {
            const Icon = fact.icon;
            return (
              <div
                key={fact.label}
                className="flex items-center gap-3 rounded-xl border border-border-subtle bg-surface p-4"
              >
                <Icon
                  className="size-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <dt className="text-xs text-muted-foreground">
                    {fact.label}
                  </dt>
                  <dd className="truncate text-sm font-bold text-primary-dark">
                    {fact.value}
                  </dd>
                </div>
              </div>
            );
          })}
        </dl>
      </div>

      <aside className="space-y-5">
        <Card>
          <CardHeader className="bg-primary-subtle">
            <CardTitle>
              <Send className="size-4" aria-hidden="true" />
              {t("offers.applyTitle")}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted-foreground">
              {t("offers.applyHint")}
            </p>
            <Button asChild variant="accent" className="w-full">
              <Link href="/connexion">{t("offers.applyNow")}</Link>
            </Button>
            <Button asChild variant="outline" className="w-full">
              <Link href="/inscription">{t("nav.public.register")}</Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>
              <Building2 className="size-4" aria-hidden="true" />
              {t("offers.employerInfo")}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p className="font-bold text-primary-dark">
              {offer.employeur.raison_sociale}
            </p>
            <p className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="size-4 shrink-0" aria-hidden="true" />
              {offer.lieu}
            </p>
            {offer.employeur.site_web ? (
              <p className="flex items-center gap-2 text-muted-foreground">
                <Globe className="size-4 shrink-0" aria-hidden="true" />
                {offer.employeur.site_web}
              </p>
            ) : null}
            {offer.employeur.telephone ? (
              <p className="flex items-center gap-2 text-muted-foreground">
                <Phone className="size-4 shrink-0" aria-hidden="true" />
                {offer.employeur.telephone}
              </p>
            ) : null}
          </CardContent>
        </Card>

        {similar.length > 0 ? (
          <section className="space-y-3">
            <h2 className="text-sm font-bold text-primary-dark">
              {t("offers.similarOffers")}
            </h2>
            {similar.map((item) => (
              <OfferCard key={item.id} offer={item} />
            ))}
          </section>
        ) : null}
      </aside>
    </div>
  );
}

function Fact({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof MapPin;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-2">
      <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
      <dt className="sr-only">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

function BulletCard({
  title,
  icon: Icon,
  items,
}: {
  title: string;
  icon: typeof ListChecks;
  items: readonly string[];
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <Icon className="size-4" aria-hidden="true" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {items.map((item) => (
            <li key={item} className="flex gap-2 text-sm leading-6">
              <Check
                className="mt-1 size-4 shrink-0 text-status-success"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
