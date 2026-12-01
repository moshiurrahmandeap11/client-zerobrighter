"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { PageHeader } from "@/components/shared/PageHeader";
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

export function WorkPageContent() {
  const t = useTranslations("pages.work");
  const tCases = useTranslations("caseStudies");
  const items = tCases.raw("items") as CaseStudy[];
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = ["all", ...Array.from(new Set(items.map((i) => i.category)))];
  const filtered =
    selectedCategory === "all"
      ? items
      : items.filter((i) => i.category === selectedCategory);

  return (
    <>
      <PageHeader title={t("title")} subtitle={t("subtitle")} />
      <section className="py-16 md:py-24">
        <div className="mx-auto w-full px-5 sm:px-8 lg:w-9/12">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`cursor-pointer border px-4 py-2 text-sm font-normal transition-opacity hover:opacity-75 ${
                    active
                      ? "border-inverse-bg bg-inverse-bg text-inverse-fg"
                      : "border-border bg-background text-foreground"
                  }`}
                >
                  {cat === "all" ? t("filterAll") : cat}
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, idx) => (
              <Reveal key={item.slug} delay={idx * 0.05}>
                <article className="flex h-full flex-col justify-between border border-border p-7">
                  <div>
                    <div className="flex items-center justify-between text-xs font-light text-muted-foreground">
                      <span>{item.category}</span>
                      <span>{item.year}</span>
                    </div>
                    <h2 className="mt-4 text-xl font-normal text-foreground">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-xs font-light text-muted-foreground">
                      {item.client}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed font-light text-muted-foreground">
                      {item.summary}
                    </p>
                  </div>
                  <div className="mt-6 border-t border-border pt-4">
                    <p className="text-xs font-light text-muted-foreground">
                      {t("outcome")}
                    </p>
                    <p className="mt-1 text-sm font-normal text-foreground">
                      {item.impact}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
