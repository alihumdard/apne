"use client";

import { Check, Send } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { formErrors } from "@/features/auth/hooks";
import { getStoredToken } from "@/lib/api/token";
import { useSession } from "@/features/auth/session-provider";
import {
  useApplications,
  useApplyToOffer,
} from "@/features/applications/hooks";

/**
 * S02 — applying to an offer.
 *
 * The panel offered a sign-in link and nothing else: signed in, it
 * still said "créez un compte", and the mutation that files an
 * application existed but was wired to nothing here. Nobody could
 * apply from the page where offers are read.
 *
 * A client component because the offer page is prerendered and this
 * part depends on who is reading it.
 */
export function ApplyPanel({ offerId }: { offerId: string }) {
  const t = useTranslations();
  const { session, isHydrated } = useSession();
  const apply = useApplyToOffer();

  // The session object always exists — it has a default — so being
  // signed in is the presence of a token, not of a session.
  const signedIn = isHydrated && getStoredToken() !== null;
  const isSeeker = signedIn && session.role === "demandeur";

  // Whether this offer has already been applied to, so the panel does
  // not invite an application that would be refused as a duplicate.
  const { data: mine } = useApplications(
    isSeeker ? { filter: { offre_id: offerId }, per_page: 1 } : {},
  );
  const already =
    isSeeker && (mine?.data.some((row) => row.offre.id === offerId) ?? false);

  const done = apply.isSuccess || already;
  const failure = apply.error ? formErrors(apply.error).message : null;

  return (
    <Card>
      <CardHeader className="bg-primary-subtle">
        <CardTitle>
          <Send className="size-4" aria-hidden="true" />
          {t("offers.applyTitle")}
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-3">
        {!isHydrated ? (
          <Skeleton className="h-24" />
        ) : done ? (
          <>
            <p className="flex items-start gap-2 rounded-lg bg-status-success-subtle px-3 py-2.5 text-sm text-status-success">
              <Check className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {t("offers.applied")}
            </p>
            <Button asChild variant="outline" className="w-full">
              <Link href="/demandeur/candidatures">
                {t("offers.trackApplication")}
              </Link>
            </Button>
          </>
        ) : isSeeker ? (
          <>
            <p className="text-sm text-muted-foreground">
              {t("offers.applySignedInHint")}
            </p>
            {failure ? (
              <p
                role="alert"
                className="rounded-lg bg-status-danger-subtle px-3 py-2.5 text-sm text-status-danger"
              >
                {failure}
              </p>
            ) : null}
            <Button
              variant="accent"
              className="w-full"
              disabled={apply.isPending}
              onClick={() => apply.mutate(offerId)}
            >
              <Send aria-hidden="true" />
              {apply.isPending ? t("common.loading") : t("offers.applyNow")}
            </Button>
          </>
        ) : signedIn ? (
          // Signed in, but as an employer or a member of staff: this
          // offer is not theirs to apply to.
          <p className="text-sm text-muted-foreground">
            {t("offers.applySeekersOnly")}
          </p>
        ) : (
          <>
            <p className="text-sm text-muted-foreground">
              {t("offers.applyHint")}
            </p>
            {/* Carry the offer through the sign-in, so pressing Postuler
                returns here rather than to a dashboard with the offer
                left to find again. */}
            <Button asChild variant="accent" className="w-full">
              <Link href={`/connexion?suivant=/offres/${offerId}`}>
                {t("offers.applyNow")}
              </Link>
            </Button>
            <Button asChild variant="outline" className="w-full">
              <Link href="/inscription">{t("nav.public.register")}</Link>
            </Button>
          </>
        )}
      </CardContent>
    </Card>
  );
}
