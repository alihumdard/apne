"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useCallback, useState, type ReactNode } from "react";

import { SessionProvider } from "@/features/auth/session-provider";

/**
 * Client providers for the authenticated zone.
 *
 * The public zone renders as Server Components and does not depend on these,
 * but they are mounted at the root so a client island anywhere can use them.
 */
export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            // Mock transport is local; a short stale time keeps the demo
            // responsive without refetch storms.
            staleTime: 30_000,
            retry: 1,
            refetchOnWindowFocus: false,
          },
        },
      }),
  );

  /**
   * Role or region changed, so every cached list is now scoped to the wrong
   * user. Without this a counsellor can see rows cached for an administrator.
   *
   * `queryClient` comes from useState, so the identity is stable for the life
   * of the provider and needs no ref.
   */
  const handleSessionChange = useCallback(() => {
    queryClient.clear();
  }, [queryClient]);

  return (
    <QueryClientProvider client={queryClient}>
      <SessionProvider onSessionChange={handleSessionChange}>
        {children}
      </SessionProvider>
    </QueryClientProvider>
  );
}
