"use client";

import { Check, Eye, FileText, Trash2, TriangleAlert } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { FileUpload } from "@/components/shared/FileUpload";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { IssuedDocuments } from "@/features/documents/components/IssuedDocuments";
import { useCurrentJobSeeker } from "@/features/jobSeekers/hooks";
import { formatDate } from "@/lib/format";
import { REQUIRED_DOCUMENTS } from "@/types/jobSeekers";

/** S09 — upload and track supporting documents. */
export function SeekerDocuments() {
  const t = useTranslations();
  const { data: me } = useCurrentJobSeeker();
  const documents = me?.data.documents ?? [];
  const [pendingNames, setPendingNames] = useState<string[]>([]);

  const providedTypes = new Set(documents.map((document) => document.type));

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="space-y-5">
        <FileUpload
          onFiles={(files) =>
            setPendingNames((current) => [
              ...current,
              ...files.map((file) => file.name),
            ])
          }
        />

        {pendingNames.length ? (
          <p
            role="status"
            className="rounded-lg bg-status-info-subtle px-4 py-3 text-sm text-status-info"
          >
            {t("auth.demoNotice")} ({pendingNames.join(", ")})
          </p>
        ) : null}

        <Card>
          <CardHeader>
            <CardTitle>
              <FileText className="size-4" aria-hidden="true" />
              {t("seeker.myDocuments", { count: documents.length })}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-canvas">
                  <TableHead>{t("seeker.documentType")}</TableHead>
                  <TableHead>{t("seeker.file")}</TableHead>
                  <TableHead>{t("seeker.addedOn")}</TableHead>
                  <TableHead>{t("common.status")}</TableHead>
                  <TableHead className="text-right">
                    {t("common.actions")}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {documents.map((document) => (
                  <TableRow key={document.id}>
                    <TableCell className="font-semibold text-primary-dark">
                      {t(`documentTypes.${document.type}`)}
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {document.fichier}
                    </TableCell>
                    <TableCell className="text-sm whitespace-nowrap">
                      {formatDate(document.date_ajout)}
                    </TableCell>
                    <TableCell>
                      <StatusBadge kind="document" status={document.statut} />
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
                          aria-label={t("common.delete")}
                          className="text-status-danger"
                        >
                          <Trash2 className="size-4" aria-hidden="true" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <IssuedDocuments />
      </div>

      <Card className="h-fit">
        <CardHeader>
          <CardTitle>{t("seeker.requiredDocuments")}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-xs text-muted-foreground">
            {t("seeker.requiredHint")}
          </p>
          <ul className="space-y-2">
            {REQUIRED_DOCUMENTS.map((type) => {
              const provided = providedTypes.has(type);
              return (
                <li
                  key={type}
                  className="flex items-center justify-between gap-2 rounded-lg border border-border-subtle px-3 py-2"
                >
                  <span className="flex min-w-0 items-center gap-2 text-sm">
                    {provided ? (
                      <Check
                        className="size-4 shrink-0 text-status-success"
                        aria-hidden="true"
                      />
                    ) : (
                      <TriangleAlert
                        className="size-4 shrink-0 text-status-pending"
                        aria-hidden="true"
                      />
                    )}
                    <span className="truncate">
                      {t(`documentTypes.${type}`)}
                    </span>
                  </span>
                  <StatusBadge
                    kind="document"
                    status={provided ? "verifie" : "a_fournir"}
                  />
                </li>
              );
            })}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
