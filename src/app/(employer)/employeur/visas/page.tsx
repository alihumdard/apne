import { Globe, Plus } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { VisaTable } from "@/features/visas/components/VisaTable";
import { currentEmployer } from "@/mocks/handlers/employers";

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
        <VisaTable employerId={currentEmployer.id} />
      </Suspense>
    </section>
  );
}
