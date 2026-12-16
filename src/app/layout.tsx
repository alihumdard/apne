import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";

import { Providers } from "@/app/providers";
import { siteSettings } from "@/config/settings";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${siteSettings.agencyShortName} ${siteSettings.country}`,
    template: `%s | ${siteSettings.agencyShortName} ${siteSettings.country}`,
  },
  description: `${siteSettings.agencyName} — offres d'emploi, accompagnement et services aux demandeurs d'emploi.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      // Browser translation extensions rewrite lang and inject nodes before
      // React hydrates, which React then reports as a mismatch. The warning
      // describes the extension, not our markup, so it is suppressed here.
      suppressHydrationWarning
    >
      <head>
        {/* The interface is French by design; asking Chrome not to offer a
            translation keeps it from rewriting the document under React. */}
        <meta name="google" content="notranslate" />
      </head>
      {/* Browser extensions write their own attributes on <body> before
          React hydrates — ColorZilla's cz-shortcut-listen among them —
          and React reports the difference as a mismatch. The warning
          describes the extension, not this markup, as on <html>. */}
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
        <NextIntlClientProvider>
          <Providers>{children}</Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
