import Link from "next/link";
import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";
import { Button } from "@/components/ui/button";
import { siteSettings } from "@/config/settings";

/**
 * The contact details on the homepage, which the navigation's "Contact"
 * item scrolls to. The full form stays on /contact.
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
    <section id="contact" className="scroll-mt-28 bg-canvas pt-10 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24">
      <Container>
        <div className="flex items-center justify-center gap-3 sm:gap-4">
          <span className="h-px w-8 bg-border sm:w-16" aria-hidden="true" />
          <h2 className="text-center text-xl font-extrabold text-primary-dark sm:text-2xl lg:text-[1.75rem]">
            {t("contactTitle")}
          </h2>
          <span className="h-px w-8 bg-border sm:w-16" aria-hidden="true" />
        </div>
        <p className="mx-auto mt-2 max-w-2xl text-center text-xs text-muted-foreground sm:text-sm">
          {t("contactText")}
        </p>

        <dl className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2 lg:grid-cols-4">
          {details.map((detail) => {
            const Icon = detail.icon;
            const body = (
              <>
                <span
                  className="flex size-11 items-center justify-center rounded-xl bg-primary-subtle text-primary"
                  aria-hidden="true"
                >
                  <Icon className="size-5" strokeWidth={1.8} />
                </span>
                <dt className="text-[0.7rem] font-semibold tracking-wide text-muted-foreground uppercase">
                  {detail.label}
                </dt>
                <dd className="text-sm font-semibold text-balance text-primary-dark">
                  {detail.value}
                </dd>
              </>
            );

            return (
              <div
                key={detail.label}
                className="flex flex-col items-center gap-2 rounded-2xl bg-surface p-5 text-center shadow-[0_1px_3px_rgba(0,0,0,0.06),0_8px_24px_-12px_rgba(0,0,0,0.12)] ring-1 ring-black/5"
              >
                {detail.href ? (
                  <a
                    href={detail.href}
                    className="flex flex-col items-center gap-2 hover:text-primary"
                  >
                    {body}
                  </a>
                ) : (
                  body
                )}
              </div>
            );
          })}
        </dl>

        <div className="mt-6 text-center">
          <Button asChild variant="outline" size="sm" className="rounded-full">
            <Link href="/contact">
              {t("contactCta")}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
