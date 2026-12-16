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
  User,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { CvSectionEditor } from "@/features/jobSeekers/components/CvSectionEditor";
import { ProfileEditForm } from "@/features/jobSeekers/components/ProfileEditForm";
import { useCurrentJobSeeker } from "@/features/jobSeekers/hooks";
import { jobSeekersService } from "@/services/jobSeekers";
import { formatDate } from "@/lib/format";
import { useRegions } from "@/features/reference/hooks";
import { cn } from "@/lib/utils";
import { LANGUAGE_LEVELS, SKILL_LEVELS } from "@/types/jobSeekers";

/** S08 — profile and CV, with a live preview of the generated CV. */
export function SeekerProfile() {
  const t = useTranslations();
  const { data: me, isPending } = useCurrentJobSeeker();
  const { data: regions } = useRegions();
  const [editing, setEditing] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloadFailed, setDownloadFailed] = useState(false);
  const seeker = me?.data;

  if (isPending || !seeker) {
    return <Skeleton className="h-96 rounded-xl" />;
  }

  const year = (iso: string | null) =>
    iso ? new Date(iso).getFullYear() : t("seeker.present");

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div className="space-y-5">
        {editing ? (
          <ProfileEditForm seeker={seeker} onClose={() => setEditing(false)} />
        ) : (
        <Card>
          <CardHeader>
            <CardTitle>
              <User className="size-4" aria-hidden="true" />
              {t("seeker.personalInfo")}
            </CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setEditing(true)}
            >
              <Pencil aria-hidden="true" />
              {t("common.edit")}
            </Button>
          </CardHeader>
          <CardContent>
            <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {[
                { label: t("seeker.fullName"), value: `${seeker.prenom} ${seeker.nom}` },
                { label: "NIN", value: seeker.nin },
                // Capitalised only where the value is a bare code. An
                // address is written as its holder wrote it, and a
                // translated label already reads as a sentence.
                { label: t("common.email"), value: seeker.email, raw: true },
                { label: t("common.phone"), value: seeker.telephone, raw: true },
                {
                  label: t("common.region"),
                  value:
                    regions?.data.find(
                      (region) => region.code === seeker.region_code,
                    )?.nom ?? null,
                  raw: true,
                },
                {
                  label: t("seeker.availability"),
                  // Stored as a code; the screen showed it raw, so a
                  // profile read "Sous_1_mois" where the PDF read
                  // "Sous 1 mois".
                  value: seeker.disponibilite
                    ? t(`availabilityLevels.${seeker.disponibilite}`)
                    : null,
                  raw: true,
                },
              ].map((row) => (
                <div key={row.label}>
                  <dt className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                    {row.label}
                  </dt>
                  <dd
                    className={cn(
                      "mt-0.5 text-sm text-foreground",
                      !row.raw && "capitalize",
                    )}
                  >
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </CardContent>
        </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle>
              <Briefcase className="size-4" aria-hidden="true" />
              {t("seeker.experiences")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CvSectionEditor
              seekerId={seeker.id}
              section="experiences"
              addLabel={t("seeker.addExperience")}
              entries={seeker.experiences}
              fields={[
                { name: "poste", label: t("seeker.position"), required: true },
                { name: "entreprise", label: t("seeker.company"), required: true },
                { name: "date_debut", label: t("seeker.startDate"), type: "date", required: true },
                { name: "date_fin", label: t("seeker.endDate"), type: "date" },
                { name: "description", label: t("common.description"), type: "textarea" },
              ]}
              renderEntry={(entry) => (
                <>
                  <p className="font-bold text-primary-dark">{String(entry.poste)}</p>
                  <p className="text-sm text-muted-foreground">
                    {String(entry.entreprise)} · {year(entry.date_debut as string)} –{" "}
                    {year((entry.date_fin as string | null) ?? null)}
                  </p>
                  {entry.description ? (
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {String(entry.description)}
                    </p>
                  ) : null}
                </>
              )}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>
              <GraduationCap className="size-4" aria-hidden="true" />
              {t("seeker.educations")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CvSectionEditor
              seekerId={seeker.id}
              section="formations"
              addLabel={t("seeker.addEducation")}
              entries={seeker.formations}
              fields={[
                { name: "diplome", label: t("seeker.degree"), required: true },
                { name: "etablissement", label: t("seeker.school"), required: true },
                { name: "annee_debut", label: t("seeker.startYear"), type: "number", required: true },
                { name: "annee_fin", label: t("seeker.endYear"), type: "number" },
              ]}
              renderEntry={(entry) => (
                <>
                  <p className="font-semibold text-primary-dark">{String(entry.diplome)}</p>
                  <p className="text-sm text-muted-foreground">
                    {String(entry.etablissement)} · {String(entry.annee_debut)} –{" "}
                    {entry.annee_fin ? String(entry.annee_fin) : t("seeker.present")}
                  </p>
                </>
              )}
            />
          </CardContent>
        </Card>

        <div className="grid gap-5 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>
                <Languages className="size-4" aria-hidden="true" />
                {t("seeker.languages")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CvSectionEditor
                seekerId={seeker.id}
                section="langues"
                addLabel={t("seeker.addLanguage")}
                entries={seeker.langues}
                fields={[
                  { name: "nom", label: t("seeker.language"), required: true },
                  {
                    name: "niveau",
                    label: t("seeker.level"),
                    required: true,
                    options: LANGUAGE_LEVELS.map((level) => ({
                      value: level,
                      label: t(`languageLevels.${level}`),
                    })),
                  },
                ]}
                renderEntry={(entry) => (
                  <span className="flex items-center gap-2">
                    <span className="text-sm font-semibold">{String(entry.nom)}</span>
                    <Badge tone="muted">
                      {t(`languageLevels.${String(entry.niveau)}`)}
                    </Badge>
                  </span>
                )}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t("seeker.skills")}</CardTitle>
            </CardHeader>
            <CardContent>
              <CvSectionEditor
                seekerId={seeker.id}
                section="competences"
                addLabel={t("seeker.addSkill")}
                entries={seeker.competences}
                fields={[
                  { name: "nom", label: t("seeker.skill"), required: true },
                  {
                    name: "niveau",
                    label: t("seeker.level"),
                    required: true,
                    options: SKILL_LEVELS.map((level) => ({
                      value: level,
                      label: t(`skillLevels.${level}`),
                    })),
                  },
                ]}
                renderEntry={(entry) => (
                  <span className="flex items-center gap-2">
                    <span className="text-sm font-semibold">{String(entry.nom)}</span>
                    <Badge tone="primary">
                      {t(`skillLevels.${String(entry.niveau)}`)}
                    </Badge>
                  </span>
                )}
              />
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Live CV preview — the same content the PDF (template T1) will carry. */}
      <aside className="space-y-4">
        <Card className="sticky top-20">
          <CardHeader>
            <CardTitle>{t("seeker.cvPreview")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              {/* Initials, not an empty grey disc: the identity photo
                  is a document the seeker uploads separately and the
                  profile does not carry it, so the circle showed
                  nothing at all and read as an image that failed. */}
              <p className="mx-auto flex size-16 items-center justify-center rounded-full bg-primary-subtle text-lg font-bold text-primary">
                {`${seeker.prenom.charAt(0)}${seeker.nom.charAt(0)}`.toUpperCase()}
              </p>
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

            <Button
              variant="accent"
              className="w-full"
              disabled={downloading}
              onClick={async () => {
                setDownloading(true);
                try {
                  await jobSeekersService.downloadCv(seeker.id);
                } catch {
                  setDownloadFailed(true);
                } finally {
                  setDownloading(false);
                }
              }}
            >
              <Download aria-hidden="true" />
              {downloading ? t("common.loading") : t("seeker.downloadCv")}
            </Button>

            {downloadFailed ? (
              <p
                role="alert"
                className="text-xs text-status-danger"
              >
                {t("seeker.downloadCvFailed")}
              </p>
            ) : null}
          </CardContent>
        </Card>
      </aside>

    </div>
  );
}
