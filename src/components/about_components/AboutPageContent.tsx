"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { PageHeader } from "@/components/shared/PageHeader";
import { Reveal } from "@/components/shared/Reveal";

interface Principle {
  title: string;
  description: string;
}

export function AboutPageContent() {
  const t = useTranslations("pages.about");
  const principles = t.raw("principles") as Principle[];

  return (
    <>
      <PageHeader title={t("title")} subtitle={t("subtitle")} />

      <section className="border-b border-border py-16 md:py-24">
        <div className="mx-auto w-full px-5 sm:px-8 lg:w-9/12">
          <Reveal>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
              <div className="md:col-span-4">
                <h2 className="text-xl font-normal text-foreground">
                  {t("storyTitle")}
                </h2>
              </div>
              <div className="md:col-span-8">
                <p className="text-base leading-relaxed font-light text-muted-foreground sm:text-lg">
                  {t("storyBody")}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto w-full px-5 sm:px-8 lg:w-9/12">
          <Reveal>
            <h2 className="text-2xl font-normal text-foreground">
              {t("principlesTitle")}
            </h2>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {principles.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.05}>
                <div className="h-full border border-border p-7">
                  <h3 className="text-lg font-normal text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed font-light text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
