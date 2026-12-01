"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { PageHeader } from "@/components/shared/PageHeader";

interface LegalSection {
  heading: string;
  body: string;
}

export function LegalPageContent({
  type,
}: {
  type: "privacy" | "terms" | "cookies";
}) {
  const t = useTranslations("pages.legal");

  const titleKey =
    type === "privacy"
      ? "privacyTitle"
      : type === "terms"
        ? "termsTitle"
        : "cookiesTitle";

  const sectionsKey =
    type === "privacy"
      ? "privacySections"
      : type === "terms"
        ? "termsSections"
        : "cookiesSections";

  const sections = t.raw(sectionsKey) as LegalSection[];

  return (
    <>
      <PageHeader title={t(titleKey)} subtitle={t("updated")} />
      <section className="py-16 md:py-24">
        <div className="mx-auto w-full space-y-10 px-5 sm:px-8 lg:w-9/12">
          {sections.map((section) => (
            <div key={section.heading} className="border-b border-border pb-8">
              <h2 className="text-xl font-normal text-foreground">
                {section.heading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed font-light text-muted-foreground sm:text-base">
                {section.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
