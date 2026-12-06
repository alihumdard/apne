"use client";

import {
  Briefcase,
  Download,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Plus,
  Trash2,
  User,
} from "lucide-react";
import { useTranslations } from "next-intl";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useCurrentJobSeeker } from "@/features/jobSeekers/hooks";
import { formatDate } from "@/lib/format";

/** S08 — profile and CV, with a live preview of the generated CV. */
export function SeekerProfile() {
  const t = useTranslations();
  const { data: me, isPending } = useCurrentJobSeeker();
  const seeker = me?.data;

  if (isPending || !seeker) {
    return <Skeleton className="h-96 rounded-xl" />;
  }

  const year = (iso: string | null) =>
    iso ? new Date(iso).getFullYear() : t("seeker.present");

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div className="space-y-5">
        <Card>
          <CardHeader>
            <CardTitle>
              <User className="size-4" aria-hidden="true" />
              {t("seeker.personalInfo")}
            </CardTitle>
            <Button variant="ghost" size="sm">
              <Pencil aria-hidden="true" />
              {t("common.edit")}
            </Button>
          </CardHeader>
          <CardContent>
            <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {[
                { label: t("seeker.fullName"), value: `${seeker.prenom} ${seeker.nom}` },
                { label: "NIN", value: seeker.nin },
                { label: t("common.email"), value: seeker.email },
                { label: t("common.phone"), value: seeker.telephone },
                { label: t("common.region"), value: seeker.region_code },
                { label: t("seeker.availability"), value: seeker.disponibilite },
              ].map((row) => (
                <div key={row.label}>
                  <dt className="text-xs text-muted-foreground">{row.label}</dt>
                  <dd className="font-semibold text-primary-dark capitalize">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>
              <Briefcase className="size-4" aria-hidden="true" />
              {t("seeker.experiences")}
            </CardTitle>
            <Button variant="accent" size="sm">
              <Plus aria-hidden="true" />
              {t("seeker.addExperience")}
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {seeker.experiences.map((experience) => (
              <article
                key={experience.id}
                className="rounded-lg border border-border-subtle p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-bold text-primary-dark">
                      {experience.poste}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {experience.entreprise} · {year(experience.date_debut)} –{" "}
                      {year(experience.date_fin)}
                    </p>
                  </div>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon" aria-label={t("common.edit")}>
                      <Pencil className="size-4" aria-hidden="true" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={t("common.delete")}
                      className="text-status-danger"
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {experience.description}
                </p>
              </article>
            ))}
          </CardContent>
        </Card>

        <div className="grid gap-5 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>
                <GraduationCap className="size-4" aria-hidden="true" />
                {t("seeker.educations")}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {seeker.formations.map((formation) => (
                <div key={formation.id}>
                  <p className="font-semibold text-primary-dark">
                    {formation.diplome}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {formation.etablissement} · {formation.annee_debut} –{" "}
                    {formation.annee_fin}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>
                <Languages className="size-4" aria-hidden="true" />
                {t("seeker.languages")}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {seeker.langues.map((langue) => (
                <div
                  key={langue.id}
                  className="flex items-center justify-between gap-2"
                >
                  <span className="text-sm font-semibold">{langue.nom}</span>
                  <Badge tone="muted">
                    {t(`languageLevels.${langue.niveau}`)}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>{t("seeker.skills")}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {seeker.competences.map((competence) => (
              <Badge key={competence.id} tone="primary">
                {competence.nom} · {t(`skillLevels.${competence.niveau}`)}
              </Badge>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Live CV preview — the same content the PDF (template T1) will carry. */}
      <aside className="space-y-4">
        <Card className="sticky top-20">
          <CardHeader>
            <CardTitle>{t("seeker.cvPreview")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div
                className="mx-auto size-16 rounded-full bg-canvas"
                aria-hidden="true"
              />
              <p className="mt-2 font-extrabold text-primary-dark">
                {seeker.prenom} {seeker.nom}
              </p>
              <p className="text-xs text-muted-foreground">{seeker.metier}</p>
              <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                {seeker.id}
              </p>
            </div>

            <dl className="space-y-1.5 border-y border-border-subtle py-3 text-xs">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Phone className="size-3.5 shrink-0" aria-hidden="true" />
                <dd>{seeker.telephone}</dd>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Mail className="size-3.5 shrink-0" aria-hidden="true" />
                <dd className="truncate">{seeker.email}</dd>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                <dd className="capitalize">{seeker.region_code}</dd>
              </div>
            </dl>

            <div>
              <p className="text-xs font-bold text-primary-dark uppercase">
                {t("seeker.experiences")}
              </p>
              <ul className="mt-2 space-y-2">
                {seeker.experiences.map((experience) => (
                  <li key={experience.id} className="text-xs">
                    <p className="font-semibold">{experience.poste}</p>
                    <p className="text-muted-foreground">
                      {experience.entreprise} · {year(experience.date_debut)} –{" "}
                      {year(experience.date_fin)}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-bold text-primary-dark uppercase">
                {t("seeker.skills")}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {seeker.competences.map((competence) => (
                  <span
                    key={competence.id}
                    className="rounded bg-primary-subtle px-2 py-0.5 text-[11px] text-primary"
                  >
                    {competence.nom}
                  </span>
                ))}
              </div>
            </div>

            <p className="text-[11px] text-muted-foreground">
              {t("seeker.profileSummary")} · {formatDate(seeker.date_inscription)}
            </p>

            <Button variant="accent" className="w-full">
              <Download aria-hidden="true" />
              {t("seeker.downloadCv")}
            </Button>
          </CardContent>
        </Card>
      </aside>
    </div>
  );
}
