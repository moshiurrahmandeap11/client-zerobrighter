"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/shared/Reveal";

export function GlobalDeploySection() {
  const t = useTranslations("globalDeploy");

  return (
    <section id="global" className="mx-auto max-w-7xl px-6 lg:px-8 pb-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-[32px] bg-ink text-white dark:border dark:border-white/10 p-10 md:p-16 grid gap-10 md:grid-cols-2 items-center">
          <div className="relative z-10">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-lime">
              {t("eyebrow")}
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight mt-4 leading-[1.05]">
              {t("heading")}
            </h2>
            <p className="text-white/70 text-lg mt-5 leading-relaxed max-w-md">
              {t("subheading")}
            </p>
          </div>

          <div className="relative z-10 flex justify-center md:justify-end">
            <svg
              viewBox="0 0 400 400"
              className="w-64 h-64 md:w-96 md:h-96"
              fill="none"
              stroke="#C4F434"
              strokeOpacity={0.35}
              strokeWidth={1.2}
              aria-hidden="true"
            >
              <circle cx="200" cy="200" r="150" />
              <ellipse cx="200" cy="200" rx="150" ry="60" />
              <ellipse cx="200" cy="200" rx="150" ry="115" />
              <ellipse cx="200" cy="200" rx="60" ry="150" />
              <ellipse cx="200" cy="200" rx="115" ry="150" />
              <line x1="50" y1="200" x2="350" y2="200" />
              <line x1="200" y1="50" x2="200" y2="350" />
              <circle cx="262" cy="150" r="6" fill="#C4F434" stroke="none" fillOpacity={1} />
              <circle cx="150" cy="235" r="5" fill="#C4F434" stroke="none" fillOpacity={1} />
              <circle cx="225" cy="275" r="4" fill="#C4F434" stroke="none" fillOpacity={1} />
              <circle cx="300" cy="245" r="4" fill="#C4F434" stroke="none" fillOpacity={1} />
            </svg>
          </div>

          <div className="absolute -right-24 -bottom-24 w-96 h-96 rounded-full bg-lime/10 blur-3xl pointer-events-none" />
        </div>
      </Reveal>
    </section>
  );
}
