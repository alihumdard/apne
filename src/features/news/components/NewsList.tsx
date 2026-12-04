"use client";

import Image from "next/image";
import {
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Grid2x2,
  GraduationCap,
  Handshake,
  Mail,
  Megaphone,
  Newspaper,
  Search,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";

import { EmptyState } from "@/components/shared/EmptyState";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatDate } from "@/lib/format";
import { newsFixtures } from "@/mocks/fixtures/news";
import type { NewsCategory } from "@/types/news";

/** Illustrations, cycled across the list. */
const IMAGES = [
  "/anpe-news-1.webp",
  "/anpe-news-2.webp",
  "/anpe-news-3.webp",
] as const;

const CATEGORIES: {
  value: NewsCategory | "all";
  key: string;
  icon: LucideIcon;
}[] = [
  { value: "all", key: "filterAll", icon: Grid2x2 },
  { value: "training", key: "categoryTraining", icon: GraduationCap },
  { value: "agency", key: "categoryAgency", icon: CalendarDays },
  { value: "partnership", key: "categoryPartnership", icon: Handshake },
  { value: "employment", key: "categoryEmployment", icon: Megaphone },
];

/**
 * Agency news: the articles beside a sidebar of search, categories, the
 * latest items and the newsletter.
 *
 * Both the filter and the search are local state rather than URL
 * parameters: the list is short, there is no pagination to share, and
 * keeping them out of the URL leaves the page prerenderable without a
 * Suspense boundary.
 */
export function NewsList() {
  const t = useTranslations("news");
  const [category, setCategory] = useState<NewsCategory | "all">("all");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const sorted = useMemo(
    () =>
      [...newsFixtures].sort((a, b) => b.publie_le.localeCompare(a.publie_le)),
    [],
  );

  /** How many items each category holds, so the counts are never stale. */
  const counts = useMemo(() => {
    const tally = new Map<string, number>([["all", sorted.length]]);
    for (const item of sorted) {
      tally.set(item.categorie, (tally.get(item.categorie) ?? 0) + 1);
    }
    return tally;
  }, [sorted]);

  const items = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return sorted.filter((item) => {
      if (category !== "all" && item.categorie !== category) return false;
      if (!needle) return true;
      return (
        item.titre.toLowerCase().includes(needle) ||
        item.chapo.toLowerCase().includes(needle)
      );
    });
  }, [sorted, category, query]);

  /** Six to a page, as the design has it: the list stays a fixed height
      however many items the agency publishes. */
  const PER_PAGE = 6;
  const pageCount = Math.max(1, Math.ceil(items.length / PER_PAGE));

  // A filter can leave the current page past the end of the results.
  const current = Math.min(page, pageCount);
  const shown = items.slice((current - 1) * PER_PAGE, current * PER_PAGE);

  const latest = sorted.slice(0, 3);

  const categoryLabel = (value: NewsCategory) =>
    t(
      value === "agency"
        ? "categoryAgency"
        : value === "employment"
          ? "categoryEmployment"
          : value === "training"
            ? "categoryTraining"
            : "categoryPartnership",
    );

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-8">
      {/* The articles. */}
      <div>
        <h2 className="text-xl font-extrabold text-primary sm:text-2xl">
          {t("allTitle")}
        </h2>
        <div className="mt-2 h-1 w-20 rounded-full bg-accent" aria-hidden="true" />

        {items.length === 0 ? (
          <div className="mt-6">
            <EmptyState
              icon={Newspaper}
              title={t("empty")}
              description={t("emptyHint")}
            />
          </div>
        ) : (
          <ul className="mt-6 grid gap-5 sm:grid-cols-2">
            {shown.map((item, index) => (
              <li
                key={item.id}
                className="flex flex-col overflow-hidden rounded-2xl bg-canvas"
              >
                <div className="relative aspect-[16/9]">
                  <Image
                    src={IMAGES[index % IMAGES.length]}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 24rem"
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 rounded-md bg-primary px-2.5 py-1 text-xs font-bold text-primary-foreground">
                    {categoryLabel(item.categorie)}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <CalendarDays className="size-3.5" aria-hidden="true" />
                    {formatDate(item.publie_le)}
                  </p>
                  <h3 className="mt-2 font-extrabold text-balance text-primary">
                    {item.titre}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-foreground/75">
                    {item.chapo}
                  </p>
                  <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-accent-hover">
                    {t("readMore")}
                    <ArrowRight className="size-4" strokeWidth={2.2} aria-hidden="true" />
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}

        {/* Paging keeps the column a fixed height, so the sidebar beside
            it never trails off into empty space. */}
        {pageCount > 1 ? (
          <nav
            className="mt-7 flex items-center justify-center gap-2"
            aria-label={t("allTitle")}
          >
            <button
              type="button"
              onClick={() => setPage(current - 1)}
              disabled={current === 1}
              aria-label={t("previousPage")}
              className="flex size-9 items-center justify-center rounded-lg bg-canvas text-primary transition-colors disabled:opacity-40 hover:not-disabled:bg-status-success-subtle focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              <ChevronLeft className="size-4" strokeWidth={2.2} aria-hidden="true" />
            </button>

            {Array.from({ length: pageCount }, (_, index) => index + 1).map(
              (number) => (
                <button
                  key={number}
                  type="button"
                  onClick={() => setPage(number)}
                  aria-current={number === current ? "page" : undefined}
                  className={`size-9 rounded-lg text-sm font-bold transition-colors focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                    number === current
                      ? "bg-primary text-primary-foreground"
                      : "bg-canvas text-primary hover:bg-status-success-subtle"
                  }`}
                >
                  {number}
                </button>
              ),
            )}

            <button
              type="button"
              onClick={() => setPage(current + 1)}
              disabled={current === pageCount}
              aria-label={t("nextPage")}
              className="flex size-9 items-center justify-center rounded-lg bg-canvas text-primary transition-colors disabled:opacity-40 hover:not-disabled:bg-status-success-subtle focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              <ChevronRight className="size-4" strokeWidth={2.2} aria-hidden="true" />
            </button>
          </nav>
        ) : null}
      </div>

      {/* Search, categories, the latest items and the newsletter. */}
      <aside className="space-y-5 lg:sticky lg:top-6 lg:self-start">
        <section className="rounded-2xl bg-canvas p-5">
          <h2 className="font-extrabold text-primary">{t("searchTitle")}</h2>
          <div className="mt-3 flex gap-2">
            <Input
              type="search"
              value={query}
              onChange={(event) => { setQuery(event.target.value); setPage(1); }}
              placeholder={t("searchPlaceholder")}
              aria-label={t("searchTitle")}
            />
            <span
              className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground"
              aria-hidden="true"
            >
              <Search className="size-4" strokeWidth={2.2} />
            </span>
          </div>
        </section>

        <section className="rounded-2xl bg-canvas p-5">
          <h2 className="font-extrabold text-primary">{t("categoriesTitle")}</h2>
          <div className="mt-2 h-1 w-14 rounded-full bg-accent" aria-hidden="true" />

          <ul className="mt-3 space-y-1">
            {CATEGORIES.map((entry) => {
              const Icon = entry.icon;
              const active = category === entry.value;
              return (
                <li key={entry.value}>
                  <button
                    type="button"
                    onClick={() => {
                      setCategory(entry.value);
                      setPage(1);
                    }}
                    aria-pressed={active}
                    className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                      active
                        ? "bg-status-success-subtle font-bold text-primary"
                        : "text-foreground/75 hover:bg-status-success-subtle/60"
                    }`}
                  >
                    <Icon className="size-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                    <span className="min-w-0 flex-1 text-left">{t(entry.key)}</span>
                    <span
                      className={`rounded-md px-2 py-0.5 text-xs font-bold ${
                        active
                          ? "bg-primary text-primary-foreground"
                          : "bg-status-success-subtle text-primary"
                      }`}
                    >
                      {counts.get(entry.value) ?? 0}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="rounded-2xl bg-canvas p-5">
          <h2 className="font-extrabold text-primary">{t("latestTitle")}</h2>
          <div className="mt-2 h-1 w-14 rounded-full bg-accent" aria-hidden="true" />

          <ul className="mt-3 space-y-3">
            {latest.map((item, index) => (
              <li key={item.id} className="flex gap-3">
                <div className="relative size-16 shrink-0 overflow-hidden rounded-lg">
                  <Image
                    src={IMAGES[index % IMAGES.length]}
                    alt=""
                    fill
                    sizes="4rem"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm leading-5 font-bold text-primary">
                    {item.titre}
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <CalendarDays className="size-3" aria-hidden="true" />
                    {formatDate(item.publie_le)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl bg-primary-dark p-5">
          <div className="flex items-start gap-3">
            <Mail
              className="size-8 shrink-0 text-primary-foreground/80"
              strokeWidth={1.6}
              aria-hidden="true"
            />
            <div className="min-w-0">
              <h2 className="font-extrabold text-primary-foreground">
                {t("newsletterTitle")}
              </h2>
              <p className="mt-1 text-sm leading-6 text-primary-foreground/80">
                {t("newsletterText")}
              </p>
            </div>
          </div>

          <form
            className="mt-4 flex flex-col gap-2 sm:flex-row"
            onSubmit={(event) => event.preventDefault()}
          >
            <Input
              type="email"
              placeholder={t("newsletterPlaceholder")}
              aria-label={t("newsletterPlaceholder")}
              className="bg-canvas"
            />
            <Button type="submit" variant="accent" className="shrink-0">
              {t("newsletterCta")}
            </Button>
          </form>
        </section>
      </aside>
    </div>
  );
}
