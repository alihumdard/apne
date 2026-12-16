"use client";

import { Check, Clock, Download, FileText, Trash2, TriangleAlert } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import { FileUpload } from "@/components/shared/FileUpload";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { IssuedDocuments } from "@/features/documents/components/IssuedDocuments";
import {
  useCurrentJobSeeker,
  useDeleteSeekerDocument,
  useSeekerDocuments,
  useUploadSeekerDocument,
} from "@/features/jobSeekers/hooks";
import { jobSeekersService } from "@/services/jobSeekers";
import { formatDate } from "@/lib/format";
import { REQUIRED_DOCUMENTS } from "@/types/jobSeekers";

/** The types the agency accepts, mirroring the API's own list. */
const UPLOADABLE = [...REQUIRED_DOCUMENTS, "cv", "autre"] as const;

/** S09 — upload and track supporting documents. */
export function SeekerDocuments() {
  const t = useTranslations();
  const { data: me } = useCurrentJobSeeker();
  const seekerId = me?.data.id ?? "";

  const { data, isPending } = useSeekerDocuments(seekerId);
  const upload = useUploadSeekerDocument(seekerId);
  const remove = useDeleteSeekerDocument(seekerId);

  const [type, setType] = useState<string>(REQUIRED_DOCUMENTS[0]);
  const [error, setError] = useState<string | null>(null);
  // The document awaiting confirmation; null while nothing is being removed.
  const [pendingDelete, setPendingDelete] = useState<string | null>(null);

  const documents = data?.data ?? [];
  const statusByType = new Map(
    documents.map((document) => [document.type, document.statut]),
  );

  const handleFiles = (files: File[]) => {
    const file = files[0];
    if (!file || !seekerId) return;

    setError(null);
    upload.mutate(
      { type, file },
      { onError: () => setError(t("seeker.uploadFailed")) },
    );
  };

  return (
    <div className="space-y-5">
      {/* Only the upload form is paired with the checklist beside it. The
          tables below span the width: the checklist is short, and keeping
          them in its column left them narrow against empty space. */}
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <Card>
          <CardHeader>
            <CardTitle>{t("seeker.addDocument")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {/* The type is chosen before the file, because the API files one
                document per type and replaces the previous one. */}
            <Select value={type} onValueChange={setType}>
              <SelectTrigger aria-label={t("seeker.documentType")}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {UPLOADABLE.map((value) => (
                  <SelectItem key={value} value={value}>
                    {t(`documentTypes.${value}`)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <FileUpload onFiles={handleFiles} />

            {upload.isPending ? (
              <p role="status" className="text-sm text-muted-foreground">
                {t("common.loading")}
              </p>
            ) : null}

            {error ? (
              <p
                role="alert"
                className="rounded-lg bg-status-danger-subtle px-4 py-3 text-sm text-status-danger"
              >
                {error}
              </p>
            ) : null}
          </CardContent>
        </Card>

        <Card className="h-fit">
          <CardHeader>
            <CardTitle>{t("seeker.requiredDocuments")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-xs text-muted-foreground">
              {t("seeker.requiredHint")}
            </p>
            <ul className="space-y-2">
              {REQUIRED_DOCUMENTS.map((required) => {
                const status = statusByType.get(required) ?? "a_fournir";
                const provided = status === "verifie";
                return (
                  <li
                    key={required}
                    className="flex items-center justify-between gap-2 rounded-lg border border-border-subtle px-3 py-2"
                  >
                    <span className="flex min-w-0 items-center gap-2 text-sm">
                      {provided ? (
                        <Check
                          className="size-4 shrink-0 text-status-success"
                          aria-hidden="true"
                        />
                      ) : status === "a_fournir" ? (
                        <TriangleAlert
                          className="size-4 shrink-0 text-status-pending"
                          aria-hidden="true"
                        />
                      ) : (
                        // Submitted, and now the counsellor's to read.
                        <Clock
                          className="size-4 shrink-0 text-muted-foreground"
                          aria-hidden="true"
                        />
                      )}
                      <span className="truncate">
                        {t(`documentTypes.${required}`)}
                      </span>
                    </span>
                    <StatusBadge kind="document" status={status} />
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>
        </div>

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
                          aria-label={t("common.download")}
                          onClick={() =>
                            void jobSeekersService.downloadDocument(
                              seekerId,
                              document.id,
                              document.fichier,
                            )
                          }
                        >
                          <Download className="size-4" aria-hidden="true" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={t("common.delete")}
                          className="text-status-danger"
                          disabled={remove.isPending}
                          onClick={() => setPendingDelete(document.id)}
                        >
                          <Trash2 className="size-4" aria-hidden="true" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
                {!isPending && documents.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={5}
                      className="py-8 text-center text-sm text-muted-foreground"
                    >
                      {t("seeker.noDocuments")}
                    </TableCell>
                  </TableRow>
                ) : null}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

      <IssuedDocuments />

      <ConfirmDialog
        open={pendingDelete !== null}
        title={t("seeker.confirmDeleteDocument")}
        description={t("seeker.confirmDeleteDocumentHint")}
        busy={remove.isPending}
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          if (!pendingDelete) return;
          remove.mutate(pendingDelete, {
            onSettled: () => setPendingDelete(null),
          });
        }}
      />

    </div>
  );
}
