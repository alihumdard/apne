"use client";

import { Check, Minus, Save, X } from "lucide-react";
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
import { usePermissionMatrix } from "@/features/admin/hooks";

/**
 * S21 — roles and permissions.
 *
 * The matrix mirrors the architecture document's §5.3 table, so the screen and
 * the spec cannot drift apart.
 */
export function PermissionMatrix() {
  const t = useTranslations();
  const { data, isPending } = usePermissionMatrix();

  if (isPending || !data) {
    return <Skeleton className="h-96 rounded-xl" />;
  }

  const { roles, features } = data.data;

  return (
    <div className="grid gap-5 xl:grid-cols-[280px_minmax(0,1fr)]">
      <Card className="h-fit">
        <CardHeader>
          <CardTitle>{t("admin.rolesCount", { count: roles.length })}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {roles.map((entry) => (
            <div
              key={entry.role}
              className="flex items-center justify-between gap-2 rounded-lg border border-border-subtle px-3 py-2.5"
            >
              {/* The card is wide enough for these names; truncating
                  left "Agent instructe…" and "Représentant …". */}
              <span className="min-w-0 text-sm font-semibold text-balance text-primary-dark">
                {t(`roles.${entry.role}`)}
              </span>
              <Badge tone="muted">
                {t("admin.usersCount", { count: entry.utilisateurs })}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="min-w-0">
        <CardHeader>
          <CardTitle>{t("admin.permissionMatrix")}</CardTitle>
          <div className="flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1.5 text-status-success">
              <Check className="size-3.5" aria-hidden="true" />
              {t("admin.authorized")}
            </span>
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <Minus className="size-3.5" aria-hidden="true" />
              {t("admin.notAuthorized")}
            </span>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-canvas">
                <TableHead className="min-w-52">
                  {t("admin.featurePermission")}
                </TableHead>
                {roles.map((entry) => (
                  // whitespace-normal overrides TableHead's nowrap: seven
                  // role names across one row need to wrap, and without
                  // this "Représentant ministériel" ran out of its column
                  // and over the one beside it.
                  <TableHead
                    key={entry.role}
                    className="w-24 text-center align-bottom whitespace-normal"
                  >
                    <span className="block text-[11px] leading-tight normal-case">
                      {t(`roles.${entry.role}`)}
                    </span>
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {features.map((feature) => (
                <TableRow key={feature.feature}>
                  <TableCell className="font-semibold text-primary-dark">
                    {t(`permissions.${feature.feature}`)}
                  </TableCell>
                  {roles.map((entry) => {
                    const allowed = feature.roles[entry.role];
                    return (
                      <TableCell key={entry.role} className="text-center">
                        <span
                          className={`inline-flex size-6 items-center justify-center rounded-full ${
                            allowed
                              ? "bg-status-success-subtle text-status-success"
                              : "bg-status-muted-subtle text-muted-foreground"
                          }`}
                          aria-label={
                            allowed
                              ? t("admin.authorized")
                              : t("admin.notAuthorized")
                          }
                        >
                          {allowed ? (
                            <Check className="size-3.5" aria-hidden="true" />
                          ) : (
                            <Minus className="size-3.5" aria-hidden="true" />
                          )}
                        </span>
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
        <div className="flex justify-end gap-2 border-t border-border-subtle px-5 py-4">
          <Button variant="ghost">
            <X aria-hidden="true" />
            {t("common.cancel")}
          </Button>
          <Button>
            <Save aria-hidden="true" />
            {t("common.save")}
          </Button>
        </div>
      </Card>
    </div>
  );
}
