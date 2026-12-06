"use client";

import { Download, FileText, Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";

import { EmptyState } from "@/components/shared/EmptyState";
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
import {
  useDownloadDocument,
  useGeneratedDocuments,
} from "@/features/documents/hooks";
import { formatDate } from "@/lib/format";

/**
 * The documents the agency has issued, with their PDFs.
 *
 * They were produced and stored but reachable from no screen: a PDF could
 * only be fetched by someone who already knew its reference.
 */
export function IssuedDocuments() {
  const t = useTranslations();
  const { data, isPending } = useGeneratedDocuments();
  const download = useDownloadDocument();

  const documents = data?.data ?? [];

  return (
    <Card className="min-w-0">
      <CardHeader>
        <CardTitle>
          <FileText className="size-4" aria-hidden="true" />
          {t("seeker.issuedTitle")}
        </CardTitle>
      </CardHeader>

      <CardContent className="p-0">
        {isPending ? (
          <div className="space-y-2 p-4">
            {Array.from({ length: 3 }).map((_, index) => (
              <Skeleton key={index} className="h-12 rounded-lg" />
            ))}
          </div>
        ) : documents.length === 0 ? (
          <div className="p-4">
            <EmptyState icon={FileText} title={t("seeker.issuedNone")} />
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-canvas">
                <TableHead>{t("seeker.documentType")}</TableHead>
                <TableHead>{t("seeker.issuedReference")}</TableHead>
                <TableHead>{t("seeker.addedOn")}</TableHead>
                <TableHead className="text-right">
                  {t("common.actions")}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {documents.map((document) => {
                const key = `verification.docType_${document.type}`;
                const busy =
                  download.isPending && download.variables === document.reference;

                return (
                  <TableRow key={document.reference}>
                    <TableCell className="font-semibold text-primary-dark">
                      {t.has(key) ? t(key) : document.type}
                    </TableCell>
                    <TableCell className="font-mono text-xs">
                      {document.reference}
                    </TableCell>
                    <TableCell>{formatDate(document.genere_at)}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={busy}
                        onClick={() => download.mutate(document.reference)}
                      >
                        {busy ? (
                          <Loader2 className="animate-spin" aria-hidden="true" />
                        ) : (
                          <Download aria-hidden="true" />
                        )}
                        {t("seeker.issuedDownload")}
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}
