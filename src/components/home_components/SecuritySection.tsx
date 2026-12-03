"use client";

import React from "react";
import { Cloud, Database, Key, UserCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/shared/Reveal";

interface SecurityItem {
  title: string;
  description: string;
}

const securityIcons = [
  <UserCheck key="rbac" className="h-5 w-5" />,
  <Cloud key="cloud" className="h-5 w-5" />,
  <Database key="backups" className="h-5 w-5" />,
  <Key key="ownership" className="h-5 w-5" />,
];

export function SecuritySection() {
  const t = useTranslations("security");
  const items = t.raw("items") as SecurityItem[];

  return (
    <section id="security" className="mx-auto max-w-7xl px-6 lg:px-8 pb-24">
      <Reveal>
        <div className="max-w-2xl mb-10">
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
      </Reveal>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {items.map((item, idx) => {
          const isLime = idx === items.length - 1;
          return (
            <Reveal key={item.title} delay={idx * 0.04}>
              <div
                className={`h-full rounded-[24px] p-7 ${
                  isLime
                    ? "bg-lime text-ink"
                    : "bg-card border border-line text-foreground"
                }`}
              >
                <span className="grid place-items-center w-12 h-12 rounded-2xl bg-ink text-lime">
                  {securityIcons[idx] ?? securityIcons[0]}
                </span>
                <h3 className="font-semibold text-lg mt-6">{item.title}</h3>
                <p
                  className={`text-sm mt-2 leading-relaxed ${
                    isLime ? "text-ink/75" : "text-muted-foreground"
                  }`}
                >
                  {item.description}
                </p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
