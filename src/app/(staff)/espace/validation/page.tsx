import { ClipboardCheck } from "lucide-react";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { ValidationQueue } from "@/features/validation/components/ValidationQueue";

/** S17 — validation queue. */
export default async function ValidationPage() {
  const t = await getTranslations("queue");

  return (
    <section className="space-y-5">
      <PageHeader
        title={t("title")}
        subtitle={t("subtitle")}
        icon={ClipboardCheck}
        breadcrumb={[{ label: t("title") }]}
      />
      <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
        <ValidationQueue />
      </Suspense>
    </section>
  );
}
