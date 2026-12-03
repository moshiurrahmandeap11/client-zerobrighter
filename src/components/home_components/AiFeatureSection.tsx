"use client";

import React from "react";
import { AlertTriangle, FileText, WandSparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/shared/Reveal";

interface AiCardItem {
  title: string;
  description: string;
}

const cardIcons = [
  <AlertTriangle key="alert" className="h-4 w-4 text-lime" />,
  <FileText key="invoice" className="h-4 w-4 text-lime" />,
];

export function AiFeatureSection() {
  const t = useTranslations("ai");
  const cards = t.raw("cards") as AiCardItem[];

  return (
    <section id="ai" className="mx-auto max-w-7xl px-6 lg:px-8 pb-24">
      <div className="bg-ink text-white dark:border dark:border-white/10 rounded-[32px] p-8 md:p-12 lg:p-14 grid gap-10 lg:grid-cols-12 items-center">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-lime">
              {t("eyebrow")}
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight mt-4 leading-[1.05]">
              {t("heading")}
            </h2>
            <p className="text-white/70 text-lg mt-5 leading-relaxed">
              {t("subheading")}
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-7 grid gap-4">
          <Reveal delay={0.04}>
            <div className="bg-lime text-ink rounded-[24px] p-7 md:p-8">
              <div className="flex items-center justify-between">
                <span className="grid place-items-center w-11 h-11 rounded-2xl bg-ink text-lime">
                  <WandSparkles className="h-5 w-5" />
                </span>
                <span className="text-sm font-medium">{t("forecastTag")}</span>
              </div>
              <h3 className="font-display text-3xl font-semibold mt-6">
                {t("forecastTitle")}
              </h3>
              <p className="mt-3 text-ink/75 leading-relaxed">
                {t("forecastText")}
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-4">
            {cards.map((card, idx) => (
              <Reveal key={card.title} delay={0.08 + idx * 0.04}>
                <div className="h-full bg-white/5 border border-white/10 rounded-[24px] p-6">
                  {cardIcons[idx] ?? cardIcons[0]}
                  <p className="font-semibold mt-4">{card.title}</p>
                  <p className="text-sm text-white/65 mt-1 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
