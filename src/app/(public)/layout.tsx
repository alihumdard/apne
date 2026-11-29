import type { ReactNode } from "react";

import { SkipLink } from "@/components/shared/SkipLink";
import { PublicFooter } from "@/components/shared/public/PublicFooter";
import { PublicHeader } from "@/components/shared/public/PublicHeader";

/**
 * Public shell. The single <main> lives here; pages return sections, so the
 * document has exactly one main landmark.
 */
export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <SkipLink />
      <PublicHeader />
      <main id="contenu" className="flex-1">{children}</main>
      <PublicFooter />
    </div>
  );
}
