"use client";

import { Check, FileText, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useDecideDocument } from "@/features/validation/hooks";
import type { ValidationItem } from "@/types/supervision";

/**
 * S17 — the papers filed with a request, and the counsellor's ruling on
 * each.
 *
 * The panel listed them read-only, and nothing anywhere could change a
 * document's status: a seeker filed their identity papers and they
 * stayed "en attente" for good. Accepting is one click; refusing asks
 * for the reason first, since the seeker is told it and has to know
 * what to put right.
 */
export function DocumentDecisions({ item }: { item: ValidationItem }) {
  const t = useTranslations();
  const decide = useDecideDocument(item.reference);
  const [refusing, setRefusing] = useState<string | null>(null);
  const [reason, setReason] = useState("");

  if (!item.documents.length) return null;

  const close = () => {
    setRefusing(null);
    setReason("");
  };

  return (
    <div>
      <p className="mb-2 flex items-center gap-2 text-sm font-bold text-primary-dark">
        <FileText className="size-4" aria-hidden="true" />
        {t("queue.submittedDocuments")}
      </p>

      <ul className="space-y-2">
        {item.documents.map((document) => (
          <li
            key={document.id}
            className="rounded-lg border border-border-subtle px-3 py-2"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="min-w-0 flex-1 truncate text-sm">
                {t(`documentTypes.${document.type}`)}
              </span>

              {/* The status the document carries, not a guess from it:
                  a refused document used to show "en attente". */}
              <StatusBadge kind="document" status={document.statut} />

              <span className="flex gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={t("queue.verifyDocument")}
                  title={t("queue.verifyDocument")}
                  className="text-status-success"
                  disabled={decide.isPending || document.statut === "verifie"}
                  onClick={() => {
                    close();
                    decide.mutate({
                      documentId: document.id,
                      statut: "verifie",
                    });
                  }}
                >
                  <Check className="size-4" aria-hidden="true" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={t("queue.refuseDocument")}
                  title={t("queue.refuseDocument")}
                  className="text-status-danger"
                  disabled={decide.isPending}
                  onClick={() =>
                    setRefusing(refusing === document.id ? null : document.id)
                  }
                >
                  <X className="size-4" aria-hidden="true" />
                </Button>
              </span>
            </div>

            {document.motif && refusing !== document.id ? (
              <p className="mt-1.5 text-xs text-status-danger">
                {document.motif}
              </p>
            ) : null}

            {refusing === document.id ? (
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <Input
                  autoFocus
                  value={reason}
                  onChange={(event) => setReason(event.target.value)}
                  placeholder={t("queue.documentReasonPlaceholder")}
                  className="h-9 min-w-0 flex-1"
                />
                <Button
                  size="sm"
                  variant="danger"
                  disabled={!reason.trim() || decide.isPending}
                  onClick={() =>
                    decide.mutate(
                      {
                        documentId: document.id,
                        statut: "rejete",
                        motif: reason.trim(),
                      },
                      { onSuccess: close },
                    )
                  }
                >
                  {t("queue.refuseDocument")}
                </Button>
                <Button size="sm" variant="ghost" onClick={close}>
                  {t("common.cancel")}
                </Button>
              </div>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
