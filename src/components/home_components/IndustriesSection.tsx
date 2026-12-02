"use client";

import React from "react";
import {
  Factory,
  GraduationCap,
  Handshake,
  Hospital,
  ShoppingCart,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/shared/Reveal";

const pillIcons = [
  <Hospital key="hospital" className="h-4 w-4 shrink-0" />,
  <GraduationCap key="education" className="h-4 w-4 shrink-0" />,
  <ShoppingCart key="retail" className="h-4 w-4 shrink-0" />,
  <Factory key="manufacturing" className="h-4 w-4 shrink-0" />,
  <Handshake key="sales" className="h-4 w-4 shrink-0" />,
];

export function IndustriesSection() {
  const t = useTranslations("industries");
  const items = t.raw("items") as string[];

  return (
    <section id="industries" className="py-20">
      <Reveal>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <h2 className="font-display text-4xl lg:text-5xl font-bold tracking-tight text-foreground max-w-2xl">
            {t("heading")}
          </h2>
          <p className="text-muted-foreground max-w-sm">
            {t("subheading")}
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.06}>
        <div className="mt-10 flex flex-wrap gap-3">
          {items.map((item, idx) => (
            <span
              key={item}
              className="inline-flex items-center gap-2 rounded-full border border-foreground/15 px-5 py-2.5 text-sm font-medium text-foreground"
            >
              {pillIcons[idx] ?? pillIcons[0]}
              <span>{item}</span>
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
