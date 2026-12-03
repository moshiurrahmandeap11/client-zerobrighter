"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/shared/Reveal";

interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  category: string;
  summary: string;
  impact: string;
  year: string;
}

export function FeaturedWorkSection() {
  const t = useTranslations("caseStudies");
  const items = t.raw("items") as CaseStudy[];

  return (
    <section id="work" className="mx-auto max-w-7xl px-6 lg:px-8 pb-24">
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
            href="/work"
            className="inline-flex items-center gap-2 font-semibold whitespace-nowrap text-foreground hover:opacity-80 transition"
          >
            <span>{t("viewAll")}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Reveal>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item, idx) => (
          <Reveal key={item.slug} delay={idx * 0.05}>
            <article className="h-full bg-card border border-line rounded-[24px] p-7 flex flex-col">
              <div className="flex items-center justify-between text-xs">
                <span className="bg-surface rounded-full px-3 py-1.5 font-semibold text-foreground">
                  {item.category}
                </span>
                <span className="text-muted-foreground">{item.year}</span>
              </div>

              <h3 className="font-display text-2xl font-semibold mt-6 leading-snug text-foreground">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground mt-2">{item.client}</p>
              <p className="text-[15px] text-muted-foreground mt-4 leading-relaxed">
                {item.summary}
              </p>

              <div className="mt-auto pt-6">
                <div className="rounded-2xl bg-lime text-ink p-4 text-sm font-semibold leading-snug">
                  {item.impact}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
