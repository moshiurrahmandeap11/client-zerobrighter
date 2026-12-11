"use client";

import React from "react";
import {
  FileCheck2,
  MessageSquare,
  Settings,
  TrendingUp,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/shared/Reveal";
import { CmsSection } from "@/types";

interface AiFeatureItem {
  title: string;
  description: string;
}

const aiIcons = [
  <TrendingUp key="forecast" className="h-5 w-5 text-lime" />,
  <Settings key="workflow" className="h-5 w-5 text-lime" />,
  <MessageSquare key="assistant" className="h-5 w-5 text-lime" />,
  <FileCheck2 key="documents" className="h-5 w-5 text-lime" />,
];

export function AiFeatureSection({ section }: { section?: CmsSection }) {
  const t = useTranslations("ai");
  const content = (section?.content ?? {}) as Record<string, unknown>;
  const eyebrow =
    typeof content.eyebrow === "string" && content.eyebrow
      ? content.eyebrow
      : t("eyebrow");
  const heading = section?.title || t("heading");
  const subheading = section?.subtitle || t("subheading");
  const cmsItems = Array.isArray(content.items)
    ? (content.items as AiFeatureItem[]).filter(
        (i) => i && typeof i.title === "string" && typeof i.description === "string"
      )
    : [];
  const items =
    cmsItems.length > 0 ? cmsItems : (t.raw("items") as AiFeatureItem[]);

  return (
    <section
      id="ai"
      className="rounded-[32px] bg-ink text-white p-8 lg:p-16 grid lg:grid-cols-2 gap-12 items-center dark:border dark:border-white/10"
    >
      <Reveal>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-lime">
            {eyebrow}
          </p>
          <h2 className="mt-4 font-display text-4xl lg:text-6xl font-bold leading-[1.02] tracking-tight">
            {heading}
          </h2>
          <p className="mt-6 text-white/65 text-lg leading-relaxed max-w-lg">
            {subheading}
          </p>
        </div>
      </Reveal>

      <div className="grid sm:grid-cols-2 gap-3">
        {items.map((item, idx) => (
          <Reveal key={item.title} delay={idx * 0.05}>
            <div className="h-full rounded-2xl bg-white/[0.06] p-6">
              {aiIcons[idx] ?? aiIcons[0]}
              <h3 className="mt-5 font-display text-lg font-semibold">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-white/60 leading-relaxed">
                {item.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
