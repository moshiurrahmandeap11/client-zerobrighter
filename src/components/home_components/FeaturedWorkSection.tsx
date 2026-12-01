"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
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
    <section className="border-b border-border py-20 md:py-24">
      <div className="mx-auto w-full px-5 sm:px-8 lg:w-9/12">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-normal tracking-tight text-foreground sm:text-3xl">
                {t("heading")}
              </h2>
              <p className="mt-2 text-base font-light text-muted-foreground">
                {t("subheading")}
              </p>
            </div>
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-sm font-normal text-foreground transition-opacity hover:opacity-75"
            >
              <span>{t("viewAll")}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {items.map((item, idx) => (
            <Reveal key={item.slug} delay={idx * 0.06}>
              <article className="flex h-full flex-col justify-between border border-border p-6">
                <div>
                  <div className="flex items-center justify-between text-xs font-light text-muted-foreground">
                    <span>{item.category}</span>
                    <span>{item.year}</span>
                  </div>
                  <h3 className="mt-4 text-xl font-normal text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed font-light text-muted-foreground">
                    {item.summary}
                  </p>
                </div>
                <div className="mt-6 border-t border-border pt-4 text-xs font-normal text-foreground">
                  {item.impact}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
