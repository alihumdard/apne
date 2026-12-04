import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";
import { NewsList } from "@/features/news/components/NewsList";

export const metadata: Metadata = { title: "Actualités" };

/** Agency news, behind the same hero the other public pages carry. */
export default async function ActualitesPage() {
  const t = await getTranslations("news");
  const tn = await getTranslations("nav");

  return (
    <>
      <section className="relative isolate overflow-hidden bg-primary-dark">
        <div
          className="relative hidden aspect-[3/1] max-h-[calc(100svh-7.5rem)] md:block"
          aria-hidden="true"
        >
          <Image
            src="/anpe-news-hero.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-top"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-primary-dark via-primary-dark/80 via-30% to-transparent to-55%"
            aria-hidden="true"
          />
        </div>

        <Container className="relative py-8 sm:py-10 md:absolute md:inset-0 md:flex md:flex-col md:justify-center md:py-0">
          <nav aria-label={t("title")} className="text-xs text-primary-foreground/70">
            <Link href="/" className="hover:text-primary-foreground">
              {tn("public.home")}
            </Link>
            <span className="mx-1.5" aria-hidden="true">
              ›
            </span>
            <span className="text-primary-foreground/90">{t("title")}</span>
          </nav>
          <h1 className="mt-2 text-2xl font-extrabold text-balance text-primary-foreground sm:text-3xl lg:text-[2.4rem]">
            {t("title")}
          </h1>
          <div className="mt-3 h-1 w-20 rounded-full bg-accent" aria-hidden="true" />
          <p className="mt-4 max-w-sm text-sm leading-6 text-primary-foreground/85 sm:text-[0.95rem] sm:leading-7 md:max-w-[26rem] lg:max-w-[30rem]">
            {t("subtitle")}
          </p>
        </Container>
      </section>

      <section className="py-8 sm:py-10 lg:py-12">
        <Container>
          <NewsList />
        </Container>
      </section>
    </>
  );
}
