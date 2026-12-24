"use client";

import { Check, Download, FileText, Upload, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";

import { StatusBadge } from "@/components/shared/StatusBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/input";
import {
  useDecideVisaPiece,
  useUploadVisaPiece,
  useVisaPieces,
} from "@/features/visas/hooks";
import { visasService } from "@/services/visas";
import type { VisaRequiredPiece } from "@/types/visas";

/**
 * The pieces filed against a work-visa file — §9.5, step 2.
 *
 * The list comes from the agency's own reference table, so every required
 * piece shows whether or not anything has been filed against it: an
 * employer sees what is still missing rather than only what they sent.
 *
 * Who may do what follows §5.2 and the step's actor. The employer files
 * the pieces; only ANPE staff rule on them, since a company marking its
 * own passport scan "valid" would make the control meaningless.
 */
export function VisaPieces({
  reference,
  canFile,
  canDecide,
}: {
  reference: string;
  /** The employer that lodged the file may add and replace pieces. */
  canFile: boolean;
  /** ANPE staff rule on what has been filed. */
  canDecide: boolean;
}) {
  const t = useTranslations();
  const { data, isPending } = useVisaPieces(reference);
  const upload = useUploadVisaPiece(reference);

  const pieces = data?.data ?? [];
  const meta = data?.meta;

  if (isPending) {
    return (
      <Card>
        <CardContent className="space-y-2 py-6">
          {[0, 1, 2].map((row) => (
            <div
              key={row}
              className="h-10 animate-pulse rounded-lg bg-canvas-subtle"
            />
          ))}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <FileText className="size-4" aria-hidden="true" />
          {t("visaFile.piecesTitle")}
        </CardTitle>
        {meta ? (
          <Badge tone={meta.dossier_complet ? "success" : "pending"}>
            {meta.dossier_complet
              ? t("visaFile.fileComplete")
              : t("visaFile.piecesProvided", {
                  provided: meta.pieces_fournies,
                  total: meta.pieces_requises,
                })}
          </Badge>
        ) : null}
      </CardHeader>

      <CardContent className="space-y-2">
        {pieces.map((piece) => (
          <PieceRow
            key={piece.code}
            reference={reference}
            piece={piece}
            canFile={canFile}
            canDecide={canDecide}
            onFile={(file) =>
              upload.mutate({ type: piece.code, file })
            }
            uploading={
              upload.isPending && upload.variables?.type === piece.code
            }
          />
        ))}

        {upload.isError ? (
          <p
            role="alert"
            className="rounded-lg bg-status-danger-subtle px-3 py-2 text-sm text-status-danger"
          >
            {t("visaFile.uploadFailed")}
          </p>
        ) : null}
      </CardContent>
    </Card>
  );
}

function PieceRow({
  reference,
  piece,
  canFile,
  canDecide,
  onFile,
  uploading,
}: {
  reference: string;
  piece: VisaRequiredPiece;
  canFile: boolean;
  canDecide: boolean;
  onFile: (file: File) => void;
  uploading: boolean;
}) {
  const t = useTranslations();
  const inputRef = useRef<HTMLInputElement>(null);
  const [refusing, setRefusing] = useState(false);
  const decide = useDecideVisaPiece(reference);

  const filed = piece.document;

  return (
    <div className="rounded-lg border border-border-subtle px-3 py-2">
      <div className="flex flex-wrap items-center gap-2">
        <span className="min-w-0 flex-1 truncate text-sm">
          {t(`documentTypes.${piece.code}`)}
          {piece.obligatoire ? (
            <span className="ml-2 text-xs text-muted-foreground">
              {t("visaFile.required")}
            </span>
          ) : null}
        </span>

        <StatusBadge kind="document" status={piece.statut} />

        {filed?.fichier ? (
          <Button
            variant="ghost"
            size="icon"
            aria-label={t("common.download")}
            onClick={() =>
              void visasService.downloadPiece(
                reference,
                filed.id,
                filed.fichier ?? "piece",
              )
            }
          >
            <Download className="size-4" aria-hidden="true" />
          </Button>
        ) : null}

        {canFile ? (
          <>
            <input
              ref={inputRef}
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) onFile(file);
                // Clear it, so filing the same file twice still fires.
                event.target.value = "";
              }}
            />
            <Button
              variant="outline"
              size="sm"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
            >
              <Upload className="size-4" aria-hidden="true" />
              {filed ? t("visaFile.replacePiece") : t("visaFile.filePiece")}
            </Button>
          </>
        ) : null}

        {canDecide && filed ? (
          <>
            <Button
              variant="ghost"
              size="icon"
              aria-label={t("visaFile.acceptPiece")}
              disabled={decide.isPending}
              onClick={() =>
                decide.mutate({ pieceId: filed.id, statut: "valide" })
              }
            >
              <Check className="size-4" aria-hidden="true" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label={t("visaFile.refusePiece")}
              disabled={decide.isPending}
              onClick={() => setRefusing(true)}
            >
              <X className="size-4" aria-hidden="true" />
            </Button>
          </>
        ) : null}
      </div>

      {filed?.motif ? (
        <p className="mt-1.5 text-xs text-status-danger">
          {t("visaFile.refusedBecause", { motif: filed.motif })}
        </p>
      ) : null}

      {filed ? (
        <RefusalDialog
          open={refusing}
          onClose={() => setRefusing(false)}
          pending={decide.isPending}
          onConfirm={(motif) =>
            decide.mutate(
              { pieceId: filed.id, statut: "rejete", motif },
              { onSuccess: () => setRefusing(false) },
            )
          }
        />
      ) : null}
    </div>
  );
}

/** §9.5 motivates every decision, so a refusal cannot be sent empty. */
function RefusalDialog({
  open,
  onClose,
  pending,
  onConfirm,
}: {
  open: boolean;
  onClose: () => void;
  pending: boolean;
  onConfirm: (motif: string) => void;
}) {
  const t = useTranslations();
  const [motif, setMotif] = useState("");

  return (
    <Dialog open={open} onOpenChange={(next) => (next ? undefined : onClose())}>
      <DialogContent closeLabel={t("common.close")}>
        <DialogHeader>
          <DialogTitle>{t("visaFile.refusePiece")}</DialogTitle>
          <DialogDescription>
            {t("visaFile.refuseReasonHint")}
          </DialogDescription>
        </DialogHeader>

        <DialogBody>
          <label htmlFor="piece-motif" className="text-sm font-medium">
            {t("visaFile.refuseReason")}
          </label>
          <Textarea
            id="piece-motif"
            rows={4}
            className="mt-2"
            value={motif}
            onChange={(event) => setMotif(event.target.value)}
          />
        </DialogBody>

        <DialogFooter>
          <Button variant="ghost" onClick={onClose} disabled={pending}>
            {t("common.cancel")}
          </Button>
          <Button
            disabled={pending || motif.trim() === ""}
            onClick={() => onConfirm(motif.trim())}
          >
            {t("visaFile.refusePiece")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
