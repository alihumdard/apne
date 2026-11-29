"use client";

import { AlertTriangle, RotateCcw } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect } from "react";

import { EmptyState } from "@/components/shared/EmptyState";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

/**
 * Error boundary body shared by every route group.
 *
 * Scoped per zone so a failure inside the staff workspace keeps the sidebar
 * and navigation usable instead of replacing the whole page.
 */
export function ZoneError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations("errors");

  useEffect(() => {
    // Replace with the real reporter once one is configured.
    console.error(error);
  }, [error]);

  return (
    <Card>
      <CardContent>
        <EmptyState
          tone="danger"
          icon={AlertTriangle}
          title={t("title")}
          description={t("description")}
          action={
            <Button onClick={reset}>
              <RotateCcw aria-hidden="true" />
              {t("retry")}
            </Button>
          }
        />
      </CardContent>
    </Card>
  );
}
