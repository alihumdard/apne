"use client";

import {
  Download,
  FileText,
  Loader2,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { EmptyState } from "@/components/shared/EmptyState";
import { Pagination } from "@/components/shared/Pagination";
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
/** Rows per page, matching the list screens built on DataTable. */
const PER_PAGE = 12;

export function IssuedDocuments() {
  const t = useTranslations();
  const { data, isPending } = useGeneratedDocuments();
  const download = useDownloadDocument();

  const [page, setPage] = useState(1);
  const documents = data?.data ?? [];

  // The agency keeps issuing documents against one file, so this list only
  // ever grows: a card is issued again each time one is reprinted.
  const pageCount = Math.max(1, Math.ceil(documents.length / PER_PAGE));
  const current = Math.min(page, pageCount);
  const visible = documents.slice((current - 1) * PER_PAGE, current * PER_PAGE);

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
              {visible.map((document) => {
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

        <Pagination
          page={current}
          lastPage={pageCount}
          from={(current - 1) * PER_PAGE + 1}
          to={Math.min(current * PER_PAGE, documents.length)}
          total={documents.length}
          onPageChange={setPage}
        />
      </CardContent>
    </Card>
  );
}
