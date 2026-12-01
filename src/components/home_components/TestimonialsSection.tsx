"use client";

import React from "react";
import { Quote } from "lucide-react";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/shared/Reveal";

interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
}

export function TestimonialsSection() {
  const t = useTranslations("testimonials");
  const items = t.raw("items") as TestimonialItem[];

  return (
    <section className="border-b border-border py-20 md:py-24">
      <div className="mx-auto w-full px-5 sm:px-8 lg:w-9/12">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="text-2xl font-normal tracking-tight text-foreground sm:text-3xl">
              {t("heading")}
            </h2>
            <p className="mt-2 text-base font-light text-muted-foreground">
              {t("subheading")}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {items.map((item, idx) => (
            <Reveal key={item.author} delay={idx * 0.06}>
              <blockquote className="flex h-full flex-col justify-between border border-border p-6">
                <div>
                  <Quote className="h-4 w-4 text-muted-foreground" />
                  <p className="mt-4 text-sm leading-relaxed font-light text-foreground">
                    {item.quote}
                  </p>
                </div>
                <footer className="mt-6 border-t border-border pt-4">
                  <p className="text-sm font-normal text-foreground">
                    {item.author}
                  </p>
                  <p className="text-xs font-light text-muted-foreground">
                    {item.role}
                  </p>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
