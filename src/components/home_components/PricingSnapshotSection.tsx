"use client";

import React from "react";
import { ArrowRight, Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/shared/Reveal";

interface PricingPlan {
  cadence: string;
  name: string;
  description: string;
  features: string[];
  cta: string;
}

export function PricingSnapshotSection() {
  const t = useTranslations("pricingSnapshot");
  const plans = t.raw("plans") as PricingPlan[];

  return (
    <section id="pricing" className="mx-auto max-w-7xl px-6 lg:px-8 pb-24">
      <Reveal>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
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
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 font-semibold whitespace-nowrap text-foreground hover:opacity-80 transition"
          >
            <span>{t("compareCta")}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Reveal>

      <div className="grid gap-5 md:grid-cols-3">
        {plans.map((plan, idx) => {
          const isFeatured = idx === 1;
          return (
            <Reveal key={plan.name} delay={idx * 0.05}>
              <div
                className={`h-full rounded-[28px] p-8 flex flex-col relative ${
                  isFeatured
                    ? "bg-ink text-white dark:border dark:border-white/10"
                    : "bg-card border border-line text-foreground"
                }`}
              >
                {isFeatured && (
                  <span className="absolute -top-3 right-8 bg-lime text-ink text-xs font-semibold rounded-full px-3 py-1">
                    {t("popularBadge")}
                  </span>
                )}

                <p
                  className={`text-xs font-semibold uppercase tracking-wider ${
                    isFeatured ? "text-white/60" : "text-muted-foreground"
                  }`}
                >
                  {plan.cadence}
                </p>
                <h3 className="font-display text-2xl font-semibold mt-3">
                  {plan.name}
                </h3>
                <p
                  className={`mt-3 leading-relaxed text-[15px] ${
                    isFeatured ? "text-white/70" : "text-muted-foreground"
                  }`}
                >
                  {plan.description}
                </p>

                <ul className="mt-6 space-y-3 text-sm">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex gap-3">
                      <Check
                        className={`h-4 w-4 mt-0.5 shrink-0 ${
                          isFeatured ? "text-lime" : ""
                        }`}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <Link href="/contact" className="mt-auto pt-8 block">
                  <span
                    className={`flex items-center justify-center h-12 rounded-full font-semibold transition ${
                      isFeatured
                        ? "bg-lime text-ink hover:opacity-90"
                        : "border border-line hover:border-foreground"
                    }`}
                  >
                    {plan.cta}
                  </span>
                </Link>
              </div>
            </Reveal>
          );
        })}
      </div>

      <div className="mt-6 text-center md:text-right">
        <Link
          href="/pricing"
          className="text-sm font-semibold underline underline-offset-4 text-foreground hover:opacity-80 transition"
        >
          {t("fullPricingCta")}
        </Link>
      </div>
    </section>
  );
}
