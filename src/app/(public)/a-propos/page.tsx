import { Check, Landmark, MapPin } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { REGIONS } from "@/config/roles";
import { siteSettings } from "@/config/settings";

export const metadata: Metadata = {
  title: "À propos",
};

export default async function AProposPage() {
  const t = await getTranslations("publicPages");

  const missions = [
    t("aboutMission1"),
    t("aboutMission2"),
    t("aboutMission3"),
    t("aboutMission4"),
  ];

  return (
    <section className="bg-canvas pb-14">
      <Container className="space-y-6 py-6">
        <PageHeader
          title={t("aboutTitle")}
          subtitle={siteSettings.agencyName}
          icon={Landmark}
          breadcrumb={[{ label: t("aboutTitle") }]}
        />

        <div className="grid gap-5 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>{t("aboutMissionTitle")}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2.5">
                {missions.map((mission) => (
                  <li key={mission} className="flex gap-2 text-sm leading-6">
                    <Check
                      className="mt-1 size-4 shrink-0 text-status-success"
                      aria-hidden="true"
                    />
                    {mission}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>
                <MapPin className="size-4" aria-hidden="true" />
                {t("aboutNetworkTitle")}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm leading-7 text-muted-foreground">
                {t("aboutNetworkText")}
              </p>
              <ul className="flex flex-wrap gap-2">
                {REGIONS.map((region) => (
                  <li
                    key={region.code}
                    className="rounded-full bg-primary-subtle px-3 py-1 text-xs font-semibold text-primary"
                  >
                    {region.name}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </Container>
    </section>
  );
}
