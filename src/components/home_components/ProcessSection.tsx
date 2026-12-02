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
  const firstTwo = steps.slice(0, 2);
  const third = steps[2];

  return (
    <section
      id="process"
      className="py-20 border-t border-border grid lg:grid-cols-3 gap-8"
    >
      <div className="lg:col-span-1">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-wider text-foreground/50">
            {t("eyebrow")}
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight text-foreground">
            {t("heading")}
          </h2>
        </Reveal>
      </div>

      {firstTwo.map((item, idx) => (
        <Reveal key={item.step} delay={idx * 0.06}>
          <div className="h-full rounded-[24px] border border-border bg-card p-8">
            <p className="font-display text-6xl font-bold text-foreground/15">
              {item.step}
            </p>
            <h3 className="mt-8 font-display text-2xl font-semibold text-foreground">
              {item.title}
            </h3>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              {item.description}
            </p>
          </div>
        </Reveal>
      ))}

      {third && (
        <Reveal
          delay={0.12}
          className="lg:col-start-2 lg:col-span-2"
        >
          <div className="rounded-[24px] bg-lime text-ink p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <p className="font-display text-6xl font-bold text-ink/30">
                {third.step}
              </p>
              <h3 className="mt-6 font-display text-2xl font-semibold">
                {third.title}
              </h3>
            </div>
            <p className="md:max-w-sm text-ink/80 leading-relaxed">
              {third.description}
            </p>
          </div>
        </Reveal>
      )}
    </section>
  );
}
