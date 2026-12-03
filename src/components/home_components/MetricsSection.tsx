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
    <section id="metrics" className="mx-auto max-w-7xl px-6 lg:px-8 pb-24">
      <Reveal>
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            {t("eyebrow")}
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight mt-4 leading-[1.05] text-foreground">
            {t("heading")}
          </h2>
          <p className="text-muted-foreground text-lg mt-5 leading-relaxed">
            {t("subheading")}
          </p>
        </div>
      </Reveal>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, idx) => {
          const isLime = idx === 0;
          const isDark = idx === items.length - 1;

          const cardClass = isLime
            ? "h-full bg-lime text-ink rounded-[24px] p-7 min-h-[250px] flex flex-col"
            : isDark
              ? "h-full bg-ink text-white dark:border dark:border-white/10 rounded-[24px] p-7 min-h-[250px] flex flex-col"
              : "h-full bg-card border border-line text-foreground rounded-[24px] p-7 min-h-[250px] flex flex-col";

          const detailClass = isLime
            ? "text-sm text-ink/75 mt-2 leading-relaxed"
            : isDark
              ? "text-sm text-white/70 mt-2 leading-relaxed"
              : "text-sm text-muted-foreground mt-2 leading-relaxed";

          return (
            <Reveal key={item.label} delay={idx * 0.04}>
              <div className={cardClass}>
                <p
                  className={`font-display text-5xl font-semibold tracking-tight ${
                    isDark ? "text-lime" : ""
                  }`}
                >
                  {item.value}
                </p>
                <p className="font-semibold mt-auto pt-10">{item.label}</p>
                <p className={detailClass}>{item.detail}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
