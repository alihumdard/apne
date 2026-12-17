"use client";

import {
  Briefcase,
  Calendar,
  CheckCircle2,
  GraduationCap,
  MapPin,
  RotateCcw,
  Save,
  TriangleAlert,
  Wrench,
} from "lucide-react";
import { useTranslations } from "next-intl";

import { useMatchingSettings } from "@/features/admin/hooks";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  MATCHING_WEIGHTS,
  scoreTone,
  type MatchingCriterion,
} from "@/config/workflows";
import { cn } from "@/lib/utils";

/**
 * S22 — matching weights with a live simulation.
 *
 * The total must equal 100; the save action is disabled otherwise, which is
 * the rule the spec states but no mockup enforces.
 */
const CRITERION_ICONS: Record<MatchingCriterion, typeof Wrench> = {
  competences: Wrench,
  experience: Briefcase,
  localisation: MapPin,
  diplome: GraduationCap,
  disponibilite: Calendar,
};

/** How well the sample candidate meets each criterion, as a ratio. */
const SAMPLE_RATIOS: Record<MatchingCriterion, number> = {
  competences: 0.9,
  experience: 0.85,
  localisation: 1,
  diplome: 0.8,
  disponibilite: 0.9,
};

export function MatchingSettings() {
  const t = useTranslations();
  // The weights the agency actually scores against live in the database.
  // Edits are held locally until saved; until one is made, what the API
  // returns is what the screen shows, so it cannot drift from the server.
  const { data } = useMatchingSettings();
  const stored = (data?.data?.ponderations ??
    MATCHING_WEIGHTS) as Record<MatchingCriterion, number>;

  const [edited, setEdited] =
    useState<Record<MatchingCriterion, number> | null>(null);
  const weights = edited ?? stored;
  type Weights = Record<MatchingCriterion, number>;
  const setWeights = (next: Weights | ((current: Weights) => Weights)) =>
    setEdited(typeof next === "function" ? next(weights) : next);

  const total = Object.values(weights).reduce((sum, value) => sum + value, 0);
  const isValid = total === 100;

  const breakdown = (
    Object.entries(weights) as [MatchingCriterion, number][]
  ).map(([criterion, weight]) => ({
    criterion,
    weight,
    obtenu: Math.round(weight * SAMPLE_RATIOS[criterion]),
  }));

  const score = breakdown.reduce((sum, entry) => sum + entry.obtenu, 0);
  const tone = scoreTone(score);

  // grid-cols-1 below lg, stated rather than left implicit: without it
  // the single track was sized from the wider of the two cards and came
  // out 30px past a phone screen.
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_380px]">
      <Card>
        <CardHeader>
          <CardTitle>{t("admin.weighting")}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          {(Object.keys(weights) as MatchingCriterion[]).map((criterion) => {
            const Icon = CRITERION_ICONS[criterion];
            return (
              <div key={criterion} className="flex items-center gap-3 sm:gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-subtle text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <label
                    htmlFor={`weight-${criterion}`}
                    className="text-sm font-semibold text-primary-dark"
                  >
                    {t(`matching.criteria.${criterion}`)}
                  </label>
                  <input
                    id={`weight-${criterion}`}
                    type="range"
                    min={0}
                    max={60}
                    step={5}
                    value={weights[criterion]}
                    onChange={(event) =>
                      setWeights((current) => ({
                        ...current,
                        [criterion]: Number(event.target.value),
                      }))
                    }
                    // min-w-0 as well as w-full: a range input carries a
                    // default intrinsic width that w-full does not beat,
                    // so the row would not shrink below it and the card
                    // ran off a phone screen.
                    className="mt-2 w-full min-w-0 accent-[var(--color-primary)]"
                  />
                </div>
                <span className="w-11 shrink-0 text-right text-sm font-bold tabular-nums text-primary-dark sm:w-14">
                  {weights[criterion]} %
                </span>
              </div>
            );
          })}

          <div
            className={cn(
              "flex items-center justify-between gap-3 rounded-lg px-4 py-3",
              isValid
                ? "bg-status-success-subtle text-status-success"
                : "bg-status-danger-subtle text-status-danger",
            )}
          >
            <span className="flex items-center gap-2 text-sm font-bold">
              {isValid ? (
                <CheckCircle2 className="size-4" aria-hidden="true" />
              ) : (
                <TriangleAlert className="size-4" aria-hidden="true" />
              )}
              {t("admin.totalWeighting")}
            </span>
            <span className="text-lg font-extrabold tabular-nums">
              {total} %
            </span>
          </div>

          {!isValid ? (
            <p role="alert" className="text-xs font-semibold text-status-danger">
              {t("admin.mustEqual100")}
            </p>
          ) : null}

          <div className="flex flex-wrap justify-end gap-2">
            <Button
              variant="outline"
              onClick={() => setEdited(null)}
            >
              <RotateCcw aria-hidden="true" />
              {t("admin.reset")}
            </Button>
            <Button disabled={!isValid}>
              <Save aria-hidden="true" />
              {t("common.save")}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="h-fit">
        <CardHeader>
          <CardTitle>{t("admin.simulation")}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-xs text-muted-foreground">
            {t("admin.simulationHint")}
          </p>

          <div className="flex items-center justify-between gap-3 rounded-lg bg-canvas px-3 py-2.5 text-sm">
            <div className="min-w-0">
              <p className="truncate font-bold text-primary-dark">Amina Issa</p>
              <p className="truncate text-xs text-muted-foreground">
                ANPE-NE-2026-000123 · Niamey
              </p>
            </div>
            <div className="min-w-0 text-right">
              <p className="truncate font-bold text-primary-dark">
                Technicien informatique
              </p>
              <p className="truncate text-xs text-muted-foreground">
                Société Minière du Niger
              </p>
            </div>
          </div>

          <div
            className={cn(
              "flex items-center justify-between gap-3 rounded-lg px-4 py-3",
              tone === "success" && "bg-status-success-subtle text-status-success",
              tone === "pending" && "bg-status-pending-subtle text-status-pending",
              tone === "danger" && "bg-status-danger-subtle text-status-danger",
            )}
          >
            <div>
              <p className="text-xs font-semibold">{t("admin.matchScore")}</p>
              <p className="text-3xl font-extrabold tabular-nums">{score} %</p>
            </div>
            <Badge
              tone={tone === "success" ? "success" : tone === "pending" ? "pending" : "danger"}
            >
              {tone === "success"
                ? t("admin.veryGood")
                : tone === "pending"
                  ? t("admin.good")
                  : t("admin.weak")}
            </Badge>
          </div>

          <div>
            <p className="mb-2 text-sm font-bold text-primary-dark">
              {t("admin.scoreDetail")}
            </p>
            <dl className="space-y-2.5">
              {breakdown.map((entry) => (
                <div key={entry.criterion} className="flex items-center gap-3">
                  <dt className="w-28 shrink-0 text-xs text-muted-foreground">
                    {t(`matching.criteria.${entry.criterion}`)}
                    <span className="ml-1 opacity-70">({entry.weight} %)</span>
                  </dt>
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-border-subtle">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{
                        width: `${entry.weight ? (entry.obtenu / entry.weight) * 100 : 0}%`,
                      }}
                    />
                  </div>
                  <dd className="w-12 shrink-0 text-right text-xs font-bold tabular-nums text-primary-dark">
                    {entry.obtenu} %
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
