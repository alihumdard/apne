import Link from "next/link";
import { FileQuestion } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Button } from "@/components/ui/button";

export default async function NotFound() {
  const t = await getTranslations("errors");

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-canvas px-6 text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-primary-subtle text-primary">
        <FileQuestion className="size-7" aria-hidden="true" />
      </span>
      <h1 className="text-2xl font-extrabold text-primary-dark">
        {t("notFoundTitle")}
      </h1>
      <p className="max-w-md text-sm text-muted-foreground">
        {t("notFoundDescription")}
      </p>
      <Button asChild>
        <Link href="/">{t("backHome")}</Link>
      </Button>
    </main>
  );
}
