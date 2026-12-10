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
 * The page's closing band rather than a fourth grid of white cards: it
 * runs the full width, so it reads as the end of the page instead of
 * repeating the rounded green panel the figures above already use.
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
      className="scroll-mt-28 bg-primary-dark py-10 text-primary-foreground sm:py-12 lg:py-14"
    >
      <Container>
        <div>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-12">
            <div>
              <h2 className="text-xl font-extrabold sm:text-2xl">
                {t("contactTitle")}
              </h2>
              <div
                className="mt-2 h-1 w-16 rounded-full bg-accent"
                aria-hidden="true"
              />
              <p className="mt-3 max-w-xl text-sm text-primary-foreground/80">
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
                        className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary-foreground/10 text-primary-foreground"
                        aria-hidden="true"
                      >
                        <Icon className="size-4" strokeWidth={1.8} />
                      </span>
                      <div className="min-w-0">
                        <dt className="text-[0.68rem] font-semibold tracking-wide text-primary-foreground/60 uppercase">
                          {detail.label}
                        </dt>
                        <dd className="text-sm font-semibold text-balance">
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
