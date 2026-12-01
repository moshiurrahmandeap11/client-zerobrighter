"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { FAQ, FaqEntry } from "@/components/shared/FAQ";
import { Reveal } from "@/components/shared/Reveal";

export function FaqSection() {
  const t = useTranslations("faq");
  const items = t.raw("items") as FaqEntry[];

  return (
    <section className="border-b border-border py-20 md:py-24">
      <div className="mx-auto w-full px-5 sm:px-8 lg:w-9/12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <h2 className="text-2xl font-normal tracking-tight text-foreground sm:text-3xl">
                {t("heading")}
              </h2>
              <p className="mt-3 text-base font-light text-muted-foreground">
                {t("subheading")}
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <FAQ items={items} />
          </div>
        </div>
      </div>
    </section>
  );
}
