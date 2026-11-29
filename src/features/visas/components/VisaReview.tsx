"use client";

import { Check, MessageSquarePlus, Send, ShieldQuestion, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { VISA_ACTIONS_BY_ROLE } from "@/config/workflows";
import { useSession } from "@/features/auth/session-provider";
import { VisaFileDetail } from "@/features/visas/components/VisaFileDetail";
import { cn } from "@/lib/utils";
import type { VisaApplication } from "@/types/visas";

/**
 * U2 — staff review of a visa file.
 *
 * Reuses the employer-facing detail view and adds the action panel. Which
 * actions appear depends on the role, per config/workflows.ts; the server
 * remains the authority.
 */
const ACTION_META: Record<
  string,
  { labelKey: string; variant: "primary" | "accent" | "outline" | "danger"; needsReason: boolean }
> = {
  transmettre: { labelKey: "visaActions.forward", variant: "primary", needsReason: false },
  demander_complements: {
    labelKey: "visaActions.requestDocuments",
    variant: "outline",
    needsReason: true,
  },
  rejeter: { labelKey: "visaActions.reject", variant: "danger", needsReason: true },
  avis_favorable: {
    labelKey: "visaActions.favourable",
    variant: "primary",
    needsReason: true,
  },
  avis_defavorable: {
    labelKey: "visaActions.unfavourable",
    variant: "danger",
    needsReason: true,
  },
  approuver: { labelKey: "visaActions.approve", variant: "accent", needsReason: false },
};

export function VisaReview({ visa }: { visa: VisaApplication }) {
  const t = useTranslations();
  const { session } = useSession();
  const [comment, setComment] = useState("");
  const [feedback, setFeedback] = useState<"done" | "reason-required" | null>(
    null,
  );

  const actions = VISA_ACTIONS_BY_ROLE[session.role] ?? [];

  return (
    <div className="space-y-5">
      <VisaFileDetail visa={visa} />

      {actions.length ? (
        <Card>
          <CardHeader>
            <CardTitle>
              <ShieldQuestion className="size-4" aria-hidden="true" />
              {t("visaActions.title")}
            </CardTitle>
            <span className="text-xs text-muted-foreground">
              {t(`roles.${session.role}`)}
            </span>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="visa-comment">{t("visaActions.comment")}</Label>
              <Textarea
                id="visa-comment"
                value={comment}
                onChange={(event) => setComment(event.target.value)}
                placeholder={t("visaActions.commentPlaceholder")}
                rows={3}
              />
            </div>

            {feedback ? (
              <p
                role="status"
                className={cn(
                  "rounded-lg px-3 py-2.5 text-sm",
                  feedback === "reason-required"
                    ? "bg-status-danger-subtle text-status-danger"
                    : "bg-status-success-subtle text-status-success",
                )}
              >
                {feedback === "reason-required"
                  ? t("visaActions.reasonRequired")
                  : t("auth.demoNotice")}
              </p>
            ) : null}

            <div className="flex flex-wrap gap-2">
              {actions.map((action) => {
                const meta = ACTION_META[action];
                if (!meta) return null;
                const Icon =
                  action === "rejeter" || action === "avis_defavorable"
                    ? X
                    : action === "demander_complements"
                      ? MessageSquarePlus
                      : action === "transmettre"
                        ? Send
                        : Check;

                return (
                  <Button
                    key={action}
                    variant={meta.variant}
                    onClick={() =>
                      setFeedback(
                        meta.needsReason && !comment.trim()
                          ? "reason-required"
                          : "done",
                      )
                    }
                  >
                    <Icon aria-hidden="true" />
                    {t(meta.labelKey)}
                  </Button>
                );
              })}
            </div>
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
