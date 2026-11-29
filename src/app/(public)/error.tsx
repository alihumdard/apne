"use client";

import { ZoneError } from "@/components/shared/ZoneError";

export default function Error(props: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return <ZoneError {...props} />;
}
