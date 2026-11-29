import { Skeleton } from "@/components/ui/skeleton";

/** Shown while a route in this zone streams in. */
export default function Loading() {
  return (
    <div className="space-y-5">
      <Skeleton className="h-24 rounded-xl" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className="h-28 rounded-xl" />
        ))}
      </div>
      <Skeleton className="h-80 rounded-xl" />
    </div>
  );
}
