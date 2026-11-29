import { BriefcaseBusiness, Plus } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { StaffOfferTable } from "@/features/offers/components/StaffOfferTable";
import { currentEmployer } from "@/mocks/handlers/employers";

/** The employer's own offers — the offer table scoped to this company. */
export default async function EmployerOffersPage() {
  const t = await getTranslations("employer");

  return (
    <section className="space-y-5">
      <PageHeader
        title={t("offersTitle")}
        subtitle={t("offersSubtitle")}
        icon={BriefcaseBusiness}
        breadcrumb={[{ label: t("offersTitle") }]}
        actions={
          <Button asChild variant="accent">
            <Link href="/employeur/offres/nouvelle">
              <Plus aria-hidden="true" />
              {t("publishOffer")}
            </Link>
          </Button>
        }
      />
      <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
        <StaffOfferTable employerId={currentEmployer.id} />
      </Suspense>
    </section>
  );
}
