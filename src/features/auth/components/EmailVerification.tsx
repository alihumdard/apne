"use client";

import { CircleCheck, CircleX, Mail } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { authService } from "@/services/auth";

type State = "checking" | "confirmed" | "failed" | "missing";

/** §6.1 — confirms the address carried by the emailed link. */
export function EmailVerification() {
  const t = useTranslations("auth");
  const params = useSearchParams();

  const email = params.get("email") ?? "";
  const token = params.get("token") ?? "";

  const [state, setState] = useState<State>(email && token ? "checking" : "missing");
  const [resent, setResent] = useState(false);
  const [resending, setResending] = useState(false);

  // React runs effects twice in development; without this the token would
  // be spent by the first run and the second would report a failure.
  const attempted = useRef(false);

  useEffect(() => {
    if (!email || !token || attempted.current) return;
    attempted.current = true;

    authService
      .verifyEmail({ email, token })
      .then(() => setState("confirmed"))
      .catch(() => setState("failed"));
  }, [email, token]);

  if (state === "checking") {
    return <Skeleton className="h-48 rounded-xl" />;
  }

  if (state === "confirmed") {
    return (
      <div className="space-y-4 text-center">
        <CircleCheck
          className="mx-auto size-12 text-status-success"
          aria-hidden="true"
        />
        <p className="text-sm leading-6 text-muted-foreground">
          {t("verifyEmailDone")}
        </p>
        <Button asChild variant="accent" className="w-full">
          <Link href="/connexion">{t("signIn")}</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4 text-center">
      <CircleX className="mx-auto size-12 text-status-danger" aria-hidden="true" />
      <p className="text-sm leading-6 text-muted-foreground">
        {state === "missing" ? t("verifyEmailMissing") : t("verifyEmailFailed")}
      </p>

      {email && !resent ? (
        <Button
          variant="accent"
          className="w-full"
          disabled={resending}
          onClick={async () => {
            setResending(true);
            try {
              await authService.resendVerification({ email });
              setResent(true);
            } finally {
              setResending(false);
            }
          }}
        >
          <Mail aria-hidden="true" />
          {t("verifyEmailResend")}
        </Button>
      ) : null}

      {resent ? (
        <p role="status" className="text-sm text-status-success">
          {t("verifyEmailResent")}
        </p>
      ) : null}

      <Button asChild variant="ghost" className="w-full">
        <Link href="/connexion">{t("signIn")}</Link>
      </Button>
    </div>
  );
}
