"use client";

import { ArrowRight, Newspaper } from "lucide-react";
import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";

import { EmptyState } from "@/components/shared/EmptyState";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatDate } from "@/lib/format";
import { newsFixtures } from "@/mocks/fixtures/news";
import type { NewsCategory } from "@/types/news";

const CATEGORIES: { value: NewsCategory | "all"; key: string }[] = [
  { value: "all", key: "filterAll" },
  { value: "agency", key: "categoryAgency" },
  { value: "employment", key: "categoryEmployment" },
  { value: "training", key: "categoryTraining" },
  { value: "partnership", key: "categoryPartnership" },
];

/**
 * Agency news, filtered by category.
 *
 * The filter is local state rather than a URL parameter: the list is short,
 * there is no pagination to share, and keeping it out of the URL leaves the
 * page prerenderable without a Suspense boundary.
 */
export function NewsList() {
  const t = useTranslations("news");
  const [category, setCategory] = useState<NewsCategory | "all">("all");

  const items = useMemo(() => {
    const sorted = [...newsFixtures].sort((a, b) =>
      b.publie_le.localeCompare(a.publie_le),
    );
    return category === "all"
      ? sorted
      : sorted.filter((item) => item.categorie === category);
  }, [category]);

  const [lead, ...rest] = items;

  return (
    <div className="space-y-5">
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label={t("title")}
      >
        {CATEGORIES.map((item) => (
          <Button
            key={item.value}
            type="button"
            size="sm"
            variant={category === item.value ? "primary" : "outline"}
            aria-pressed={category === item.value}
            onClick={() => setCategory(item.value)}
          >
            {t(item.key)}
          </Button>
        ))}
      </div>

      {items.length === 0 ? (
        <Card>
          <CardContent>
            <EmptyState
              icon={Newspaper}
              title={t("empty")}
              description={t("emptyHint")}
            />
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          <article>
            <Card className="overflow-hidden">
              <div
                className="h-36 bg-primary-subtle sm:h-44"
                aria-hidden="true"
              />
              <CardContent className="space-y-2.5">
                <Meta
                  category={lead.categorie}
                  date={lead.publie_le}
                  featured
                />
                <h2 className="text-lg font-semibold text-balance sm:text-xl">
                  {lead.titre}
                </h2>
                <p className="text-sm text-muted-foreground">{lead.chapo}</p>
                <Button variant="ghost" size="sm" type="button">
                  {t("readMore")}
                  <ArrowRight aria-hidden="true" />
                </Button>
              </CardContent>
            </Card>
          </article>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((item) => (
              <article key={item.id} className="h-full">
                <Card className="flex h-full flex-col">
                  <CardContent className="flex flex-1 flex-col gap-2.5">
                    <Meta category={item.categorie} date={item.publie_le} />
                    <h3 className="font-semibold text-balance">{item.titre}</h3>
                    <p className="flex-1 text-sm text-muted-foreground">
                      {item.chapo}
                    </p>
                    <Button
                      variant="ghost"
                      size="sm"
                      type="button"
                      className="self-start"
                    >
                      {t("readMore")}
                      <ArrowRight aria-hidden="true" />
                    </Button>
                  </CardContent>
                </Card>
              </article>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function Meta({
  category,
  date,
  featured,
}: {
  category: NewsCategory;
  date: string;
  featured?: boolean;
}) {
  const t = useTranslations("news");
  const key = {
    agency: "categoryAgency",
    employment: "categoryEmployment",
    training: "categoryTraining",
    partnership: "categoryPartnership",
  }[category];

  return (
    <div className="flex flex-wrap items-center gap-2">
      {featured ? <Badge tone="pending">{t("featured")}</Badge> : null}
      <Badge tone="info">{t(key)}</Badge>
      <span className="text-xs text-muted-foreground">
        {t("published")} {formatDate(date)}
      </span>
    </div>
  );
}
