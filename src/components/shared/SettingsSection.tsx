import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

/**
 * One titled block on a settings screen.
 *
 * Settings pages are a stack of these: a heading, a sentence saying what the
 * block governs, and the controls. Keeping the frame here means a new block is
 * its fields and nothing else.
 */
export function SettingsSection({
  icon: Icon,
  title,
  hint,
  action,
  children,
}: {
  icon: LucideIcon;
  title: string;
  hint?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <Card>
      <CardHeader>
        <div className="min-w-0">
          <CardTitle>
            <Icon className="size-4 shrink-0" aria-hidden="true" />
            {title}
          </CardTitle>
          {hint ? (
            <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
          ) : null}
        </div>
        {action}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}
