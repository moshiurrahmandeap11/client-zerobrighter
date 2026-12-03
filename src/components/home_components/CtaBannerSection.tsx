"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/shared/Reveal";
import { useQuickDemo } from "./QuickDemoModal";

export function CtaBannerSection() {
  const t = useTranslations("cta");
  const tFooter = useTranslations("footer");
  const { openDemo } = useQuickDemo();

  return (
    <section id="cta" className="mx-auto max-w-7xl px-6 lg:px-8 pt-6 pb-10">
      <Reveal>
        <div className="bg-lime text-ink rounded-[32px] p-8 md:p-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
          <div className="max-w-xl">
            <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight leading-[1.05]">
              {t("heading")}
            </h2>
            <p className="text-ink/80 text-lg mt-5 leading-relaxed">
              {t("subheading")}
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={openDemo}
                className="inline-flex items-center gap-2 h-12 px-7 rounded-full bg-ink text-white font-semibold whitespace-nowrap shrink-0 cursor-pointer hover:opacity-90 transition"
              >
                <span>{t("primary")}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={`mailto:${tFooter("email")}`}
                className="inline-flex items-center h-12 px-7 rounded-full border border-ink font-semibold whitespace-nowrap shrink-0 hover:bg-ink/5 transition"
              >
                {t("secondary")}
              </a>
            </div>
            <p className="text-sm text-ink/70">{t("note")}</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
