"use client";

import React from "react";
import { ArrowRight, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useQuickDemo } from "./QuickDemoModal";

interface LimeMetric {
  label: string;
  value: string;
}

export function HeroSection() {
  const t = useTranslations("hero");
  const { openDemo } = useQuickDemo();
  const limeMetrics = t.raw("limeCard.metrics") as LimeMetric[];

  return (
    <section id="hero" className="mx-auto max-w-7xl px-6 lg:px-8 pt-6 lg:pt-8">
      <div className="grid gap-5 lg:grid-cols-12">
        <motion.div
          id="hero-intro"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 bg-card border border-line rounded-[32px] p-8 md:p-12 lg:p-14 flex flex-col justify-between"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              {t("eyebrow")}
            </p>
            <h1 className="font-display text-[3.25rem] md:text-7xl font-semibold leading-[1.02] tracking-tight mt-6 text-foreground">
              {t("titleLine1")}
              <br />
              {t("titleLine2")}{" "}
              <span className="inline-block bg-lime text-ink rounded-2xl px-3 md:px-4 leading-[1.1]">
                {t("titleHighlight")}
              </span>
            </h1>
            <p className="mt-8 text-lg text-muted-foreground max-w-md leading-relaxed">
              {t("subtitle")}
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={openDemo}
              className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-inverse-bg text-inverse-fg font-semibold whitespace-nowrap cursor-pointer hover:opacity-85 transition"
            >
              <span>{t("primaryCta")}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              href="/#services"
              className="inline-flex items-center h-12 px-6 rounded-full bg-surface border border-line text-foreground font-semibold whitespace-nowrap hover:border-foreground/40 transition"
            >
              {t("secondaryCta")}
            </Link>
          </div>
        </motion.div>

        <motion.aside
          id="hero-stat"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 bg-lime text-ink rounded-[32px] p-8 md:p-10 flex flex-col"
        >
          <div className="flex items-center justify-between">
            <span className="grid place-items-center w-12 h-12 rounded-2xl bg-ink text-lime">
              <Zap className="h-5 w-5" />
            </span>
            <span className="text-sm font-medium text-ink/80">
              {t("limeCard.tag")}
            </span>
          </div>

          <div className="mt-auto pt-16">
            <p className="font-display text-7xl md:text-8xl font-semibold tracking-tight leading-none">
              {t("limeCard.statNumber")}
              <sup className="text-3xl md:text-4xl align-top ml-1">
                {t("limeCard.statUnit")}
              </sup>
            </p>
            <p className="mt-5 text-lg leading-snug text-ink/85 max-w-xs">
              {t("limeCard.description")}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3">
            {limeMetrics.map((metric) => (
              <div key={metric.label} className="rounded-2xl bg-white/50 p-4">
                <p className="text-xs text-ink/70">{metric.label}</p>
                <p className="font-semibold mt-1 text-ink">{metric.value}</p>
              </div>
            ))}
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
