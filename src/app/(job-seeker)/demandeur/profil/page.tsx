import { UserCircle } from "lucide-react";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { SeekerProfile } from "@/features/jobSeekers/components/SeekerProfile";

/** S08 — my profile and CV. */
export default async function SeekerProfilePage() {
  const t = await getTranslations("seeker");

  return (
    <section className="space-y-5">
      <PageHeader
        title={t("profileTitle")}
        subtitle={t("profileSubtitle")}
        icon={UserCircle}
        breadcrumb={[{ label: t("profileTitle") }]}
      />
      <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
        <SeekerProfile />
      </Suspense>
    </section>
  );
}
