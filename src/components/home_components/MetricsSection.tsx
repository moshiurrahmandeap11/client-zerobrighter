"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/shared/Reveal";

interface MetricItem {
  value: string;
  label: string;
  detail: string;
}

export function MetricsSection() {
  const t = useTranslations("metrics");
  const items = t.raw("items") as MetricItem[];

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
          {items.map((item, idx) => (
            <Reveal key={item.label} delay={idx * 0.05}>
              <div className="h-full border border-border p-6">
                <p className="text-3xl font-normal tracking-tight text-foreground sm:text-4xl">
                  {item.value}
                </p>
                <p className="mt-3 text-base font-normal text-foreground">
                  {item.label}
                </p>
                <p className="mt-2 text-sm leading-relaxed font-light text-muted-foreground">
                  {item.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
