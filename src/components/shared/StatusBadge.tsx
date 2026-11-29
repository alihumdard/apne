import { useTranslations } from "next-intl";

import { Badge } from "@/components/ui/badge";
import {
  ACCOUNT_STATUS_META,
  AGENT_STATUS_META,
  APPLICATION_STATUS_META,
  CARD_STATUS_META,
  DOCUMENT_STATUS_META,
  OFFER_STATUS_META,
  VISA_STATUS_META,
  type AccountStatus,
  type AgentStatus,
  type ApplicationStatus,
  type CardStatus,
  type DocumentStatus,
  type OfferStatus,
  type VisaStatus,
} from "@/config/statuses";

/**
 * One badge for every status in the platform. The tone comes from
 * config/statuses.ts so a status can never be shown in two different colours
 * on two different screens.
 */
type StatusBadgeProps =
  | { kind: "offer"; status: OfferStatus }
  | { kind: "application"; status: ApplicationStatus }
  | { kind: "account"; status: AccountStatus }
  | { kind: "card"; status: CardStatus }
  | { kind: "visa"; status: VisaStatus }
  | { kind: "agent"; status: AgentStatus }
  | { kind: "document"; status: DocumentStatus };

const REGISTRY = {
  offer: OFFER_STATUS_META,
  application: APPLICATION_STATUS_META,
  account: ACCOUNT_STATUS_META,
  card: CARD_STATUS_META,
  visa: VISA_STATUS_META,
  agent: AGENT_STATUS_META,
  document: DOCUMENT_STATUS_META,
} as const;

export function StatusBadge({
  kind,
  status,
  className,
}: StatusBadgeProps & { className?: string }) {
  const t = useTranslations();
  const registry = REGISTRY[kind] as Record<
    string,
    { tone: "success" | "pending" | "danger" | "info" | "muted"; labelKey: string }
  >;
  const meta = registry[status];

  if (!meta) return null;

  return (
    <Badge tone={meta.tone} className={className}>
      {t(meta.labelKey)}
    </Badge>
  );
}
