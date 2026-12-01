import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";

/**
 * "Comment ca marche" — the four steps from signing up to applying.
 *
 * Numbered rather than illustrated: the sequence is the point, and a number
 * carries it without inventing an icon for each stage.
 */
export async function HomeSteps() {
  const t = await getTranslations("home");

  const steps = [
    { title: t("step1Title"), text: t("step1Text") },
    { title: t("step2Title"), text: t("step2Text") },
    { title: t("step3Title"), text: t("step3Text") },
    { title: t("step4Title"), text: t("step4Text") },
  ];

  return (
    <section className="bg-canvas py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="flex items-center justify-center gap-3 sm:gap-4">
          <span className="h-px w-8 bg-border sm:w-16" aria-hidden="true" />
          <h2 className="text-center text-xl font-extrabold text-primary-dark sm:text-2xl lg:text-[1.75rem]">
            {t("stepsTitle")}
          </h2>
          <span className="h-px w-8 bg-border sm:w-16" aria-hidden="true" />
        </div>
        <p className="mx-auto mt-2 max-w-2xl text-center text-xs text-muted-foreground sm:text-sm">
          {t("stepsSubtitle")}
        </p>

        {/* The connecting line turns four items into one path. Drawn
            behind the numbers, and only where they sit in a row. */}
        <ol className="relative mt-7 grid gap-5 sm:mt-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <span
            className="absolute top-5 right-[12.5%] left-[12.5%] hidden h-0.5 bg-primary/15 lg:block"
            aria-hidden="true"
          />
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="relative flex gap-3 lg:flex-col lg:items-center lg:gap-3 lg:text-center"
            >
              <span
                className="z-10 flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-extrabold text-primary-foreground ring-4 ring-canvas"
                aria-hidden="true"
              >
                {index + 1}
              </span>
              <div className="min-w-0">
                <h3 className="font-bold text-primary-dark">{step.title}</h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  {step.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
