"use client";

import React from "react";
import {
  ArrowRight,
  Factory,
  GraduationCap,
  Hospital,
  ShoppingCart,
  Sparkles,
  Zap,
} from "lucide-react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { CmsSection } from "@/types";

interface LimeMetric {
  label: string;
  value: string;
}

const industryIcons = [
  <Hospital key="hospital" className="h-4 w-4 shrink-0" />,
  <GraduationCap key="education" className="h-4 w-4 shrink-0" />,
  <ShoppingCart key="retail" className="h-4 w-4 shrink-0" />,
  <Factory key="manufacturing" className="h-4 w-4 shrink-0" />,
];

export function HeroSection({ section }: { section?: CmsSection }) {
  const t = useTranslations("hero");
  const limeMetrics = t.raw("limeCard.metrics") as LimeMetric[];
  const industryItems = t.raw("industriesCard.items") as string[];
  const content = (section?.content ?? {}) as Record<string, unknown>;
  const eyebrow =
    typeof content.eyebrow === "string" && content.eyebrow
      ? content.eyebrow
      : t("eyebrow");
  const subtitle = section?.subtitle || t("subtitle");
  const primaryCta =
    typeof content.primaryCta === "string" && content.primaryCta
      ? content.primaryCta
      : t("primaryCta");
  const secondaryCta =
    typeof content.secondaryCta === "string" && content.secondaryCta
      ? content.secondaryCta
      : t("secondaryCta");

  return (
    <section id="hero" className="pt-8 pb-16">
      <div className="grid lg:grid-cols-12 gap-4 auto-rows-min">
        <motion.div
          id="hero-title"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 rounded-[28px] bg-card border border-border p-8 sm:p-10 lg:p-14 flex flex-col justify-between min-h-[440px] lg:min-h-[480px]"
        >
          <p className="text-sm font-semibold tracking-wide uppercase text-foreground/50">
            {eyebrow}
          </p>

          <div className="mt-8 lg:mt-0">
            <h1 className="font-display text-5xl sm:text-6xl lg:text-[92px] font-bold leading-[0.95] tracking-tight text-foreground">
              {t("titleLine1")}
              <br />
              {t("titleLine2")}{" "}
              <span className="inline-block bg-lime text-ink px-2 rounded-xl">
                {t("titleHighlight")}
              </span>
            </h1>

            <p className="mt-8 text-lg text-muted-foreground max-w-lg leading-relaxed">
              {subtitle}
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-inverse-bg text-inverse-fg font-semibold px-6 py-3.5 rounded-full hover:opacity-85 transition"
              >
                <span>{primaryCta}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/#services"
                className="inline-flex items-center gap-2 border border-foreground/20 text-foreground font-medium px-6 py-3.5 rounded-full hover:bg-foreground/5 transition"
              >
                {secondaryCta}
              </Link>
            </div>
          </div>
        </motion.div>

        <motion.div
          id="hero-tile-lime"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 rounded-[28px] bg-lime text-ink p-8 lg:p-10 flex flex-col justify-between min-h-[420px] lg:min-h-[480px]"
        >
          <div className="flex items-center justify-between">
            <span className="w-12 h-12 rounded-2xl bg-ink text-lime flex items-center justify-center">
              <Zap className="h-5 w-5" />
            </span>
            <span className="text-sm font-medium">{t("limeCard.tag")}</span>
          </div>

          <div className="my-6 lg:my-0">
            <p className="font-display text-7xl font-bold tracking-tight">
              {t("limeCard.statNumber")}
              <span className="text-3xl align-top ml-1">
                {t("limeCard.statUnit")}
              </span>
            </p>
            <p className="mt-3 text-lg leading-snug">
              {t("limeCard.description")}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 text-sm">
            {limeMetrics.map((metric) => (
              <div key={metric.label} className="rounded-2xl bg-white/60 p-4">
                <p className="text-ink/60">{metric.label}</p>
                <p className="font-semibold mt-1 text-ink">{metric.value}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          id="hero-tile-industries"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-4 rounded-[28px] bg-card border border-border p-8"
        >
          <p className="font-display text-xl font-semibold text-foreground">
            {t("industriesCard.title")}
          </p>
          <ul className="mt-6 space-y-3 text-[15px]">
            {industryItems.map((item, idx) => (
              <li
                key={item}
                className={`flex items-center justify-between ${
                  idx < industryItems.length - 1
                    ? "border-b border-border pb-3"
                    : ""
                }`}
              >
                <span className="flex items-center gap-3 text-foreground">
                  <span className="w-5 flex items-center justify-center">
                    {industryIcons[idx] ?? industryIcons[0]}
                  </span>
                  <span>{item}</span>
                </span>
                <span
                  className="h-1.5 w-1.5 rounded-full bg-foreground/30 shrink-0"
                  aria-hidden="true"
                />
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          id="hero-tile-ai"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-4 rounded-[28px] bg-ink text-white p-8 flex flex-col justify-between gap-8 dark:border dark:border-white/10"
        >
          <Sparkles className="h-6 w-6 text-lime" />
          <div>
            <p className="font-display text-2xl font-semibold leading-snug">
              {t("aiCard.title")}
            </p>
            <p className="mt-3 text-white/60 text-sm leading-relaxed">
              {t("aiCard.description")}
            </p>
          </div>
        </motion.div>

        <motion.div
          id="hero-tile-cta"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-4 rounded-[28px] border border-border bg-card p-8 flex flex-col justify-between"
        >
          <p className="text-muted-foreground text-sm">
            {t("exploreCard.eyebrow")}
          </p>
          <Link
            href="/services"
            className="mt-8 inline-flex items-center justify-between font-display text-2xl font-semibold text-foreground hover:underline underline-offset-8"
          >
            <span>{t("exploreCard.cta")}</span>
            <ArrowRight className="h-5 w-5 shrink-0" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
