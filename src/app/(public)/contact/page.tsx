import { Info, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { siteSettings } from "@/config/settings";

export const metadata: Metadata = {
  title: "Contact",
};

/** Contact details are placeholders until ANPE confirms them (correction G5). */
export default async function ContactPage() {
  const t = await getTranslations("publicPages");

  const items = [
    {
      icon: Mail,
      label: t("contactEmail"),
      value: siteSettings.contact.email,
      href: `mailto:${siteSettings.contact.email}`,
    },
    {
      icon: Phone,
      label: t("contactPhone"),
      value: siteSettings.contact.phone,
      href: `tel:${siteSettings.contact.phone.replace(/\s/g, "")}`,
    },
    {
      icon: MapPin,
      label: t("contactAddress"),
      value: siteSettings.contact.address,
      href: null,
    },
  ];

  return (
    <section className="bg-canvas pb-14">
      <Container className="space-y-6 py-6">
        <PageHeader
          title={t("contactTitle")}
          subtitle={t("contactSubtitle")}
          icon={Mail}
          breadcrumb={[{ label: t("contactTitle") }]}
        />

        <div className="grid gap-4 md:grid-cols-3">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.label}>
                <CardContent className="flex items-center gap-3">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-subtle text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="rounded-sm font-bold text-primary-dark hover:text-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="font-bold text-primary-dark">
                        {item.value}
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <p className="flex items-start gap-2 rounded-lg bg-status-info-subtle px-4 py-3 text-sm text-status-info">
          <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {t("contactPlaceholderNotice")}
        </p>
      </Container>
    </section>
  );
}
