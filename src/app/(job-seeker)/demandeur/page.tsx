import { Suspense } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { SeekerDashboard } from "@/features/jobSeekers/components/SeekerDashboard";
import { SeekerGreeting } from "@/features/jobSeekers/components/SeekerGreeting";

/** S07 — job seeker dashboard. */
export default function JobSeekerDashboardPage() {
  return (
    <section className="space-y-5">
      <SeekerGreeting />
      <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
        <SeekerDashboard />
      </Suspense>
    </section>
  );
}
