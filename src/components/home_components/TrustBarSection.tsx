"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/shared/Reveal";

export function TrustBarSection() {
  const t = useTranslations("trust");
  const partners = t.raw("partners") as string[];

  return (
    <section className="border-b border-border py-10">
      <div className="mx-auto w-full px-5 sm:px-8 lg:w-9/12">
        <Reveal>
          <p className="text-sm font-light text-muted-foreground">
            {t("caption")}
          </p>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {partners.map((partner) => (
              <div
                key={partner}
                className="flex h-12 items-center border border-border px-4 text-sm font-normal text-foreground"
              >
                {partner}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
