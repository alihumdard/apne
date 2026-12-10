import Link from "next/link";
import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";
import { Button } from "@/components/ui/button";
import { siteSettings } from "@/config/settings";

/**
 * The contact details on the homepage, which the navigation's "Contact"
 * item scrolls to. The full form stays on /contact.
 *
 * One card rather than a grid of four, and in white: the figures above
 * are a rounded green panel and the footer below is the same green
 * again, so a green band here ran the two together into one block with
 * the wave stranded inside it.
 */
export async function HomeContact() {
  const t = await getTranslations("home");

  const details = [
    {
      icon: MapPin,
      label: t("contactAddressLabel"),
      value: siteSettings.contact.address,
      href: null,
    },
    {
      icon: Phone,
      label: t("contactPhoneLabel"),
      value: siteSettings.contact.phone,
      href: `tel:${siteSettings.contact.phone.replace(/\s/g, "")}`,
    },
    {
      icon: Mail,
      label: t("contactEmailLabel"),
      value: siteSettings.contact.email,
      href: `mailto:${siteSettings.contact.email}`,
    },
    {
      icon: Clock,
      label: t("contactHoursLabel"),
      value: t("contactHours"),
      href: null,
    },
  ];

  return (
    <section
      id="contact"
      className="scroll-mt-28 bg-canvas pb-12 sm:pb-16 lg:pb-20"
    >
      <Container>
        <div className="rounded-2xl bg-surface p-6 shadow-[0_1px_3px_rgba(0,0,0,0.06),0_12px_32px_-16px_rgba(0,0,0,0.18)] ring-1 ring-black/5 sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-12">
            <div>
              <h2 className="text-xl font-extrabold text-primary-dark sm:text-2xl">
                {t("contactTitle")}
              </h2>
              <div
                className="mt-2 h-1 w-16 rounded-full bg-accent"
                aria-hidden="true"
              />
              <p className="mt-3 max-w-xl text-sm text-muted-foreground">
                {t("contactText")}
              </p>

              <dl className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {details.map((detail) => {
                  const Icon = detail.icon;
                  const value = detail.href ? (
                    <a
                      href={detail.href}
                      className="underline-offset-4 hover:underline"
                    >
                      {detail.value}
                    </a>
                  ) : (
                    detail.value
                  );

                  return (
                    <div key={detail.label} className="flex items-start gap-3">
                      <span
                        className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary-subtle text-primary"
                        aria-hidden="true"
                      >
                        <Icon className="size-4" strokeWidth={1.8} />
                      </span>
                      <div className="min-w-0">
                        <dt className="text-[0.68rem] font-semibold tracking-wide text-muted-foreground uppercase">
                          {detail.label}
                        </dt>
                        <dd className="text-sm font-semibold text-balance text-primary-dark">
                          {value}
                        </dd>
                      </div>
                    </div>
                  );
                })}
              </dl>
            </div>

            <Button
              asChild
              variant="accent"
              className="w-full rounded-full lg:w-auto"
            >
              <Link href="/contact">
                {t("contactCta")}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
