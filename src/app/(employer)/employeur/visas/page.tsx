import { Globe, Plus } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { CurrentEmployerScope } from "@/features/employers/components/CurrentEmployerScope";
import { VisaTable } from "@/features/visas/components/VisaTable";

/** Employer work-visa files. */
export default async function EmployerVisasPage() {
  const t = await getTranslations("employer");

  return (
    <section className="space-y-5">
      <PageHeader
        title={t("visasTitle")}
        subtitle={t("visasSubtitle")}
        icon={Globe}
        breadcrumb={[{ label: t("visasTitle") }]}
        actions={
          <Button asChild variant="accent">
            <Link href="/employeur/visas/nouvelle">
              <Plus aria-hidden="true" />
              {t("newVisa")}
            </Link>
          </Button>
        }
      />
      <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
        <CurrentEmployerScope
          table={VisaTable}
          fallbackTitle={t("noCompany")}
        />
      </Suspense>
    </section>
  );
}
