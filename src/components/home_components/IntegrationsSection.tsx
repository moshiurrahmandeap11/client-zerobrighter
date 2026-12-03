"use client";

import React from "react";
import {
  CreditCard,
  FileSpreadsheet,
  MessageSquare,
  Plug,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/shared/Reveal";

interface IntegrationItem {
  title: string;
  description: string;
}

const integrationIcons = [
  <CreditCard key="payments" className="h-5 w-5" />,
  <MessageSquare key="messaging" className="h-5 w-5" />,
  <FileSpreadsheet key="spreadsheets" className="h-5 w-5" />,
  <Plug key="apis" className="h-5 w-5" />,
];

export function IntegrationsSection() {
  const t = useTranslations("integrations");
  const items = t.raw("items") as IntegrationItem[];

  return (
    <section id="integrations" className="mx-auto max-w-7xl px-6 lg:px-8 pb-24">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              {t("eyebrow")}
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mt-4 leading-[1.1] text-foreground">
              {t("heading")}
            </h2>
            <p className="text-muted-foreground mt-5 leading-relaxed">
              {t("subheading")}
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-8 grid sm:grid-cols-2 gap-4">
          {items.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.04}>
              <div className="h-full bg-card border border-line rounded-[24px] p-6 flex gap-4">
                <span className="grid place-items-center w-11 h-11 shrink-0 rounded-2xl bg-surface text-foreground">
                  {integrationIcons[idx] ?? integrationIcons[0]}
                </span>
                <div>
                  <h3 className="font-semibold text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
