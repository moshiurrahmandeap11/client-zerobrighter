"use client";

import React from "react";
import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { PageHeader } from "@/components/shared/PageHeader";
import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/ui/Button";

interface PlanItem {
  name: string;
  price: string;
  cadence: string;
  description: string;
  features: string[];
}

export function PricingPageContent() {
  const t = useTranslations("pages.pricing");
  const plans = t.raw("plans") as PlanItem[];

  return (
    <>
      <PageHeader title={t("title")} subtitle={t("subtitle")} />
      <section className="py-16 md:py-24">
        <div className="mx-auto w-full px-5 sm:px-8 lg:w-9/12">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {plans.map((plan, idx) => (
              <Reveal key={plan.name} delay={idx * 0.06}>
                <div className="flex h-full flex-col justify-between border border-border p-8">
                  <div>
                    <h2 className="text-xl font-normal text-foreground">
                      {plan.name}
                    </h2>
                    <div className="mt-4 flex items-baseline gap-2">
                      <span className="text-3xl font-normal text-foreground sm:text-4xl">
                        {plan.price}
                      </span>
                      <span className="text-sm font-light text-muted-foreground">
                        {plan.cadence}
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed font-light text-muted-foreground">
                      {plan.description}
                    </p>

                    <ul className="mt-6 space-y-3 border-t border-border pt-6">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-sm font-light text-foreground"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-4">
                    <Link href="/contact">
                      <Button
                        fullWidth
                        variant={idx === 1 ? "primary" : "outline"}
                      >
                        {t("cta")}
                      </Button>
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
