import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/format";
import { newsFixtures } from "@/mocks/fixtures/news";

/** One illustration per card, in the order the items are shown. */
const IMAGES = [
  "/anpe-news-1.webp",
  "/anpe-news-2.webp",
  "/anpe-news-3.webp",
] as const;

const CATEGORY_KEY = {
  agency: "categoryAgency",
  employment: "categoryEmployment",
  training: "categoryTraining",
  partnership: "categoryPartnership",
} as const;

/** The three most recent news items, from the same fixture /actualites uses. */
export async function HomeNews() {
  const t = await getTranslations("home");
  const tn = await getTranslations("news");

  const items = [...newsFixtures]
    .sort((a, b) => b.publie_le.localeCompare(a.publie_le))
    .slice(0, 3);

  return (
    <section
      id="news"
      className="scroll-mt-28 bg-canvas py-10 sm:py-12 lg:py-14">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-primary-dark sm:text-2xl lg:text-[1.75rem]">
              {t("newsTitle")}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {t("newsSubtitle")}
            </p>
          </div>
          <Button asChild variant="outline" size="sm" className="rounded-full">
            <Link href="/actualites">
              {t("newsAll")}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <ul className="mt-5 grid gap-3 sm:mt-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {items.map((item, index) => (
            <li key={item.id}>
              <Link
                href="/actualites"
                className="group flex h-full flex-col overflow-hidden rounded-2xl bg-surface shadow-[0_1px_3px_rgba(0,0,0,0.06),0_8px_24px_-12px_rgba(0,0,0,0.12)] ring-1 ring-black/5 transition-all hover:-translate-y-0.5 hover:shadow-[0_2px_6px_rgba(0,0,0,0.08),0_14px_30px_-10px_rgba(0,0,0,0.18)] focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              >
                <span className="relative block h-32 overflow-hidden bg-primary-subtle sm:h-36">
                  <Image
                    src={IMAGES[index % IMAGES.length]}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </span>
                <span className="flex flex-1 flex-col gap-2 p-4 sm:p-5">
                  <span className="flex flex-wrap items-center gap-2">
                    <Badge tone="info">{tn(CATEGORY_KEY[item.categorie])}</Badge>
                    <span className="text-xs text-muted-foreground">
                      {formatDate(item.publie_le)}
                    </span>
                  </span>
                  <span className="block font-bold text-balance text-primary-dark">
                    {item.titre}
                  </span>
                  <span className="line-clamp-3 text-sm leading-6 text-muted-foreground">
                    {item.chapo}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
