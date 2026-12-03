"use client";

import React from "react";
import {
  ArrowRight,
  Factory,
  GraduationCap,
  Hospital,
  ShoppingCart,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/shared/Reveal";

interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

const industryIcons = [
  <Hospital key="hospital" className="h-4 w-4 text-muted-foreground shrink-0" />,
  <GraduationCap key="education" className="h-4 w-4 text-muted-foreground shrink-0" />,
  <ShoppingCart key="retail" className="h-4 w-4 text-muted-foreground shrink-0" />,
  <Factory key="manufacturing" className="h-4 w-4 text-muted-foreground shrink-0" />,
];

export function IndustriesSection() {
  const tInd = useTranslations("industries");
  const tProc = useTranslations("process");
  const industries = tInd.raw("items") as string[];
  const steps = tProc.raw("steps") as ProcessStep[];

  return (
    <section id="industries" className="mx-auto max-w-7xl px-6 lg:px-8 pb-24">
      <div className="grid gap-5 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <div className="h-full bg-card border border-line rounded-[28px] p-8 md:p-10">
            <h3 className="font-display text-2xl font-semibold text-foreground">
              {tInd("cardTitle")}
            </h3>
            <ul className="mt-6 divide-y divide-line">
              {industries.map((item, idx) => (
                <li key={item}>
                  <Link
                    href="/services"
                    className="flex items-center justify-between py-4 font-medium text-foreground hover:text-muted-foreground transition-colors"
                  >
                    <span className="flex items-center gap-3">
                      <span className="w-5 flex items-center justify-center">
                        {industryIcons[idx] ?? industryIcons[0]}
                      </span>
                      <span>{item}</span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.05} className="lg:col-span-7">
          <div
            id="process"
            className="h-full bg-card border border-line rounded-[28px] p-8 md:p-10"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              {tProc("eyebrow")}
            </p>
            <h3 className="font-display text-2xl font-semibold mt-3 text-foreground">
              {tProc("heading")}
            </h3>

            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {steps.map((step, idx) => {
                const isLast = idx === steps.length - 1;
                return (
                  <div
                    key={step.step}
                    className={`rounded-2xl p-6 ${
                      isLast
                        ? "bg-lime text-ink"
                        : "bg-surface text-foreground"
                    }`}
                  >
                    <span
                      className={`font-display text-sm font-semibold ${
                        isLast ? "text-ink/70" : "text-muted-foreground"
                      }`}
                    >
                      {step.step}
                    </span>
                    <p className="font-semibold text-lg mt-3">{step.title}</p>
                    <p
                      className={`text-sm mt-2 leading-relaxed ${
                        isLast ? "text-ink/75" : "text-muted-foreground"
                      }`}
                    >
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
