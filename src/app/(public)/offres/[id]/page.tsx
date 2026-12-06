import { Briefcase, SearchX } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";
import { EmptyState } from "@/components/shared/EmptyState";
import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { OfferDetail } from "@/features/offers/components/OfferDetail";
import { offersService } from "@/services/offers";

/**
 * S02 — public offer detail.
 *
 * `params` is URL data, so the read sits inside a Suspense boundary while the
 * banner above stays in the static shell.
 */
export default async function OffreDetailPage({
  params,
}: PageProps<"/offres/[id]">) {
  const t = await getTranslations();

  return (
    <section className="bg-canvas pb-12">
      <Container className="space-y-5 py-6">
        <PageHeader
          title={t("offers.detailTitle")}
          subtitle={t("offers.detailSubtitle")}
          icon={Briefcase}
          breadcrumb={[
            { label: t("offers.publicTitle"), href: "/offres" },
            { label: t("offers.detailTitle") },
          ]}
        />

        <Suspense fallback={<OfferDetailSkeleton />}>
          <OfferDetailLoader params={params} />
        </Suspense>
      </Container>
    </section>
  );
}

async function OfferDetailLoader({
  params,
}: {
  params: PageProps<"/offres/[id]">["params"];
}) {
  const { id } = await params;
  const t = await getTranslations();

  const [offer, similar] = await Promise.all([
    offersService.get(id).catch(() => null),
    offersService.similar(id).catch(() => ({ data: [] })),
  ]);

  if (!offer) {
    return (
      <EmptyState
        icon={SearchX}
        title={t("offers.notFound")}
        description={t("offers.notFoundHint")}
        action={
          <Button asChild variant="outline" size="sm">
            <Link href="/offres">{t("offers.backToList")}</Link>
          </Button>
        }
      />
    );
  }

  return <OfferDetail offer={offer.data} similar={similar.data} />;
}

function OfferDetailSkeleton() {
  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div className="space-y-5">
        <Skeleton className="h-44 rounded-xl" />
        <Skeleton className="h-36 rounded-xl" />
        <Skeleton className="h-64 rounded-xl" />
      </div>
      <div className="space-y-5">
        <Skeleton className="h-56 rounded-xl" />
        <Skeleton className="h-44 rounded-xl" />
      </div>
    </div>
  );
}
