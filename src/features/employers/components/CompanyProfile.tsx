"use client";

import {
  Building2,
  CheckCircle2,
  Eye,
  Mail,
  MapPin,
  Pencil,
  ShieldCheck,
  UserPlus,
  Users,
} from "lucide-react";
import { useTranslations } from "next-intl";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { REGIONS } from "@/config/roles";
import {
  useCurrentEmployer,
  useEmployerUsers,
} from "@/features/employers/hooks";

/** S13 — company profile and team accounts. */
export function CompanyProfile() {
  const t = useTranslations();
  const { data: me, isPending } = useCurrentEmployer();
  const employer = me?.data;
  const { data: users } = useEmployerUsers(employer?.id ?? "");

  if (isPending || !employer) {
    return <Skeleton className="h-96 rounded-xl" />;
  }

  const region = REGIONS.find((item) => item.code === employer.region_code);

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader>
          <CardTitle>
            <Building2 className="size-4" aria-hidden="true" />
            {employer.raison_sociale}
          </CardTitle>
          <div className="flex items-center gap-2">
            <Badge tone="success">
              <CheckCircle2 aria-hidden="true" />
              {t("employer.companyValidated")}
            </Badge>
            <Button variant="accent" size="sm">
              <Pencil aria-hidden="true" />
              {t("common.edit")}
            </Button>
          </div>
        </CardHeader>
        <CardContent className="grid gap-5 sm:grid-cols-[auto_1fr]">
          <div
            className="size-24 shrink-0 rounded-xl bg-primary-subtle"
            aria-hidden="true"
          />
          <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
            <Field
              label={t("employer.companyName")}
              value={employer.raison_sociale}
            />
            <Field
              label={t("employer.sector")}
              value={t(`sectors.${employer.secteur}`)}
            />
            <Field label={t("employer.rccm")} value="NI-NIA-2026-B-1234" />
            <Field
              label={t("employer.address")}
              value={`${region?.name ?? ""}, Niger`}
              icon={MapPin}
            />
            <div>
              <dt className="text-xs text-muted-foreground">
                {t("employer.nif")}
              </dt>
              <dd className="mt-0.5">
                {/* Deliberately missing, as in the mockup: the screen must show
                    how an incomplete field is surfaced. */}
                <Badge tone="pending">{t("employer.toProvide")}</Badge>
              </dd>
            </div>
            <Field label={t("common.phone")} value={employer.telephone ?? "—"} />
          </dl>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            <Users className="size-4" aria-hidden="true" />
            {t("employer.teamTitle")}
          </CardTitle>
          <Button variant="accent" size="sm">
            <UserPlus aria-hidden="true" />
            {t("employer.inviteUser")}
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-canvas">
                <TableHead>{t("common.name")}</TableHead>
                <TableHead>{t("common.role")}</TableHead>
                <TableHead>{t("common.email")}</TableHead>
                <TableHead>{t("common.status")}</TableHead>
                <TableHead className="text-right">
                  {t("common.actions")}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {(users?.data ?? []).map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-semibold text-primary-dark">
                    {user.prenom} {user.nom}
                  </TableCell>
                  <TableCell>
                    <Badge
                      tone={user.role === "responsable" ? "primary" : "muted"}
                    >
                      <ShieldCheck aria-hidden="true" />
                      {user.role === "responsable"
                        ? t("employer.roleResponsable")
                        : t("employer.roleRecruteur")}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Mail className="size-3.5 shrink-0" aria-hidden="true" />
                      {user.email}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge tone="success">
                      <CheckCircle2 aria-hidden="true" />
                      Actif
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={t("common.view")}
                      >
                        <Eye className="size-4" aria-hidden="true" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={t("common.edit")}
                      >
                        <Pencil className="size-4" aria-hidden="true" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

function Field({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon?: typeof MapPin;
}) {
  return (
    <div>
      <dt className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
        {label}
      </dt>
      <dd className="mt-0.5 flex items-center gap-1.5 text-sm text-foreground">
        {Icon ? (
          <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
        ) : null}
        {value}
      </dd>
    </div>
  );
}
