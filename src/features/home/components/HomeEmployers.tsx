import Link from "next/link";
import { ArrowRight, Building2, Check } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";
import { Button } from "@/components/ui/button";

/**
 * The employer's entry point on the homepage, which the navigation's
 * "Employeurs" item scrolls to.
 */
export async function HomeEmployers() {
  const t = await getTranslations("home");

  const points = [
    t("employersPoint1"),
    t("employersPoint2"),
    t("employersPoint3"),
  ];

  return (
    <section id="employers" className="scroll-mt-28 py-10 sm:py-12 lg:py-14">
      <Container>
        {/* The action lines up with the heading rather than the middle of
            the list: centred, it floated between two of the points with
            nothing to align to. */}
        <div className="grid gap-6 rounded-2xl bg-primary px-5 py-8 sm:px-8 sm:py-10 lg:grid-cols-[1fr_auto] lg:items-start lg:gap-12 lg:px-10">
          <div>
            <h2 className="flex items-center gap-2.5 text-xl font-extrabold text-primary-foreground sm:text-2xl lg:text-[1.75rem]">
              <Building2 className="size-6 shrink-0 text-accent" aria-hidden="true" />
              {t("employersTitle")}
            </h2>
            <p className="mt-2.5 max-w-xl text-sm leading-6 text-primary-foreground/80 sm:text-[0.95rem]">
              {t("employersText")}
            </p>

            <ul className="mt-5 space-y-2.5">
              {points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-primary-foreground/90"
                >
                  <Check
                    className="mt-0.5 size-4 shrink-0 text-accent"
                    strokeWidth={2.4}
                    aria-hidden="true"
                  />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <Button asChild variant="accent" className="rounded-full px-6 lg:shrink-0">
            <Link href="/employeurs">
              {t("employersCta")}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
