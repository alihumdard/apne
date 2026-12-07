"use client";

import type { ComponentType } from "react";

import { EmptyState } from "@/components/shared/EmptyState";
import { Skeleton } from "@/components/ui/skeleton";
import { useCurrentEmployer } from "@/features/employers/hooks";

/**
 * Renders a table scoped to the company the signed-in user belongs to.
 *
 * The employer screens used to read a fixture for this, which meant every
 * account saw the same company's offers and candidates. The identifier has
 * to come from the session, and the session is only known in the browser,
 * so the lookup happens here rather than in the page.
 *
 * The table arrives as a component rather than a render prop because these
 * pages are server components, and a function cannot cross that boundary.
 */
export function CurrentEmployerScope({
  table: Table,
  fallbackTitle,
}: {
  table: ComponentType<{ employerId?: string }>;
  fallbackTitle: string;
}) {
  const { data, isPending, isError } = useCurrentEmployer();

  if (isPending) {
    return <Skeleton className="h-96 rounded-xl" />;
  }

  if (isError || !data?.data.id) {
    return <EmptyState title={fallbackTitle} />;
  }

  return <Table employerId={data.data.id} />;
}
