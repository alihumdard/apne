"use client";

import { CheckCircle2, Send } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

/**
 * The public contact form.
 *
 * There is no endpoint for it yet, so it acknowledges the message rather
 * than pretending to deliver one: a form that silently discarded what a
 * citizen typed would be worse than one that says where it stands.
 */
export function ContactForm() {
  const t = useTranslations("publicPages");
  const [sent, setSent] = useState(false);

  const subjects = [
    t("contactSubjectInfo"),
    t("contactSubjectSupport"),
    t("contactSubjectEmployer"),
    t("contactSubjectOther"),
  ];

  const required = (
    <span className="text-status-danger" aria-hidden="true">
      {" "}
      *
    </span>
  );

  return (
    <form
      className="mt-6 space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="contact-name">
            {t("contactFieldName")}
            {required}
          </Label>
          <Input
            id="contact-name"
            name="name"
            required
            autoComplete="name"
            placeholder={t("contactFieldNamePlaceholder")}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="contact-email">
            {t("contactFieldEmail")}
            {required}
          </Label>
          <Input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={t("contactFieldEmailPlaceholder")}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="contact-phone">{t("contactFieldPhone")}</Label>
          <Input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder={t("contactFieldPhonePlaceholder")}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="contact-subject">
            {t("contactFieldSubject")}
            {required}
          </Label>
          <select
            id="contact-subject"
            name="subject"
            required
            defaultValue=""
            className="h-10 w-full rounded-lg border border-border bg-surface px-3 text-sm text-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:outline-none"
          >
            <option value="" disabled>
              {t("contactFieldSubjectPlaceholder")}
            </option>
            {subjects.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="contact-message">
          {t("contactFieldMessage")}
          {required}
        </Label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          placeholder={t("contactFieldMessagePlaceholder")}
          className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:outline-none"
        />
      </div>

      {sent ? (
        <p
          role="status"
          className="flex items-center gap-2 rounded-lg bg-status-success-subtle px-3 py-2.5 text-sm text-status-success"
        >
          <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
          {t("contactSent")}
        </p>
      ) : null}

      <Button type="submit" variant="accent" className="rounded-lg px-6">
        <Send aria-hidden="true" />
        {t("contactSubmit")}
      </Button>
    </form>
  );
}
