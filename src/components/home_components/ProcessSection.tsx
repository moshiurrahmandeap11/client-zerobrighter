"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/shared/Reveal";

interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export function ProcessSection() {
  const t = useTranslations("process");
  const steps = t.raw("steps") as ProcessStep[];

  return (
    <section className="border-b border-border py-20 md:py-24">
      <div className="mx-auto w-full px-5 sm:px-8 lg:w-9/12">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="text-2xl font-normal tracking-tight text-foreground sm:text-3xl">
              {t("heading")}
            </h2>
            <p className="mt-2 text-base font-light text-muted-foreground">
              {t("subheading")}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 0.05}>
              <div className="h-full border border-border p-6">
                <span className="text-sm font-light text-muted-foreground">
                  {item.step}
                </span>
                <h3 className="mt-4 text-lg font-normal text-foreground">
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
  );
}
