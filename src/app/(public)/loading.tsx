import { Container } from "@/components/shared/Container";
import { Skeleton } from "@/components/ui/skeleton";

/** Shown while a public route streams in. */
export default function Loading() {
  return (
    <Container className="space-y-5 py-6">
      <Skeleton className="h-28 rounded-xl" />
      <Skeleton className="h-96 rounded-xl" />
    </Container>
  );
}
