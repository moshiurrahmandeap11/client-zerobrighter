"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  Bell,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/shared/Reveal";

interface IndustryKpi {
  value: string;
  label: string;
}

interface IndustryShowcaseItem {
  tab: string;
  name: string;
  headline: string;
  modules: string[];
  aiTitle: string;
  aiText: string;
  kpis: IndustryKpi[];
  alert: string;
  cta: string;
}

export function ProductShowcaseSection() {
  const t = useTranslations("productShowcase");
  const industries = t.raw("industries") as IndustryShowcaseItem[];
  const [activeTab, setActiveTab] = useState(0);

  const current = industries[activeTab] ?? industries[0];
  if (!current) return null;

  return (
    <section id="product" className="mx-auto max-w-7xl px-6 lg:px-8 pb-24">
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

      <div
        id="industry-tabs"
        role="tablist"
        className="flex flex-wrap gap-2 mb-6"
      >
        {industries.map((item, idx) => {
          const isActive = idx === activeTab;
          return (
            <button
              key={item.tab}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(idx)}
              className={`h-11 px-5 rounded-full border text-sm font-semibold whitespace-nowrap cursor-pointer transition ${
                isActive
                  ? "bg-inverse-bg text-inverse-fg border-inverse-bg"
                  : "bg-card text-foreground border-line hover:border-foreground"
              }`}
            >
              {item.tab}
            </button>
          );
        })}
      </div>

      <div className="bg-card border border-line rounded-[32px] p-8 lg:p-12 grid gap-10 lg:grid-cols-12">
        <div id="product-info" className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            {current.tab}
          </p>
          <h3 className="font-display text-3xl font-semibold mt-3 text-foreground">
            {current.name}
          </h3>
          <p className="text-lg leading-snug mt-3 text-foreground">
            {current.headline}
          </p>

          <ul className="mt-7 space-y-3.5 text-[15px] text-foreground">
            {current.modules.map((mod) => (
              <li key={mod} className="flex gap-3">
                <CheckCircle2 className="h-4 w-4 mt-1 shrink-0 text-foreground" />
                <span>{mod}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 bg-lime text-ink rounded-[24px] p-6">
            <p className="text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{t("builtInAi")}</span>
            </p>
            <p className="font-semibold mt-2">{current.aiTitle}</p>
            <p className="text-sm text-ink/80 mt-1.5 leading-relaxed">
              {current.aiText}
            </p>
          </div>

          <Link
            href="/services"
            className="mt-7 inline-flex items-center gap-2 font-semibold underline underline-offset-4 text-foreground hover:opacity-80 transition"
          >
            <span>{current.cta}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div id="product-preview" className="lg:col-span-7">
          <div className="bg-surface rounded-[24px] p-6 md:p-8 h-full flex flex-col">
            <div className="flex items-center justify-between">
              <p className="font-display text-lg font-semibold text-foreground">
                {current.name}
              </p>
              <span className="inline-flex items-center gap-2 text-xs font-semibold bg-card text-foreground border border-line rounded-full px-3 py-1.5">
                <span className="w-2 h-2 rounded-full bg-lime ring-2 ring-ink" />
                {t("liveBadge")}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3 md:gap-4 mt-6">
              {current.kpis.map((kpi) => (
                <div
                  key={kpi.label}
                  className="bg-card border border-line/60 rounded-2xl p-4 md:p-5"
                >
                  <p className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-foreground">
                    {kpi.value}
                  </p>
                  <p className="text-xs md:text-sm text-muted-foreground mt-1.5 leading-snug">
                    {kpi.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 bg-ink text-white dark:border dark:border-white/10 rounded-2xl p-5 flex gap-4 items-start">
              <span className="grid place-items-center w-10 h-10 shrink-0 rounded-xl bg-lime text-ink">
                <Bell className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-wider text-white/60">
                  {t("sampleAlert")}
                </p>
                <p className="text-sm leading-relaxed mt-1">{current.alert}</p>
              </div>
            </div>

            <div className="mt-auto pt-4 grid grid-cols-2 gap-3">
              <div className="bg-card border border-line/60 rounded-2xl p-4 text-sm flex items-center gap-2 text-foreground">
                <span className="h-2 w-2 rounded-full bg-lime ring-1 ring-ink shrink-0" />
                <span>{t("syncStatus")}</span>
              </div>
              <div className="bg-card border border-line/60 rounded-2xl p-4 text-sm flex items-center gap-2 text-foreground">
                <ShieldCheck className="h-4 w-4 text-muted-foreground shrink-0" />
                <span>{t("roleAccess")}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
