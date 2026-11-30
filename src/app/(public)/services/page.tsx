import { Briefcase, Globe, IdCard, Layers, Search, UserPlus } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = { title: "Nos services" };

/** Services index — the destination behind the nav's Services dropdown. */
export default async function ServicesPage() {
  const t = await getTranslations();

  const services = [
    { href: "/offres", icon: Search, label: t("footer.searchJobs") },
    { href: "/inscription", icon: UserPlus, label: t("footer.createAccount") },
    { href: "/carte-anpe", icon: IdCard, label: t("nav.public.card") },
    { href: "/visas-travail", icon: Globe, label: t("footer.visaRequests") },
    { href: "/employeurs", icon: Briefcase, label: t("nav.public.employerSpace") },
  ];

  return (
    <section className="bg-canvas pb-14">
      <Container className="space-y-6 py-6">
        <PageHeader
          title={t("servicesPage.title")}
          subtitle={t("servicesPage.subtitle")}
          icon={Layers}
          breadcrumb={[{ label: t("servicesPage.title") }]}
        />

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <li key={service.href}>
                <Link
                  href={service.href}
                  className="block h-full rounded-xl focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                >
                  <Card className="h-full transition-shadow hover:shadow-md">
                    <CardContent className="flex items-center gap-4">
                      <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary-subtle text-primary">
                        <Icon className="size-6" aria-hidden="true" />
                      </span>
                      <span className="font-bold text-primary-dark">
                        {service.label}
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
