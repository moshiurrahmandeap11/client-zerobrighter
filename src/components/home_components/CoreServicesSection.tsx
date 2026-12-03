"use client";

import React from "react";
import {
  Factory,
  Globe,
  GraduationCap,
  Hospital,
  ShoppingCart,
  Users,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/shared/Reveal";

interface FallbackService {
  title: string;
  shortDescription: string;
}

const serviceIcons = [
  <Globe key="globe" className="h-5 w-5" />,
  <Hospital key="hospital" className="h-5 w-5" />,
  <GraduationCap key="school" className="h-5 w-5" />,
  <Factory key="erp" className="h-5 w-5" />,
  <ShoppingCart key="ecommerce" className="h-5 w-5" />,
  <Users key="crm" className="h-5 w-5" />,
];

export function CoreServicesSection() {
  const t = useTranslations("servicesSection");
  const services = t.raw("fallback") as FallbackService[];

  return (
    <section id="services" className="mx-auto max-w-7xl px-6 lg:px-8 py-24">
      <Reveal>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end mb-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              {t("eyebrow")}
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight mt-4 leading-[1.05] text-foreground">
              {t("heading")}
            </h2>
          </div>
          <p className="lg:col-span-5 text-muted-foreground text-lg leading-relaxed">
            {t("subheading")}
          </p>
        </div>
      </Reveal>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, idx) => {
          const isDark = idx === 0;
          const isLime = idx === services.length - 1;

          const cardClass = isDark
            ? "group bg-ink text-white dark:border dark:border-white/10 rounded-[24px] p-7 flex flex-col min-h-[230px] transition-opacity hover:opacity-95"
            : isLime
              ? "group bg-lime text-ink rounded-[24px] p-7 flex flex-col min-h-[230px] transition-opacity hover:opacity-95"
              : "group bg-card border border-line rounded-[24px] p-7 flex flex-col min-h-[230px] hover:border-foreground transition";

          const iconClass = isDark
            ? "grid place-items-center w-12 h-12 rounded-2xl bg-lime text-ink"
            : isLime
              ? "grid place-items-center w-12 h-12 rounded-2xl bg-ink text-lime"
              : "grid place-items-center w-12 h-12 rounded-2xl bg-surface text-foreground";

          const descClass = isDark
            ? "text-white/70 mt-2 text-[15px] leading-relaxed"
            : isLime
              ? "text-ink/75 mt-2 text-[15px] leading-relaxed"
              : "text-muted-foreground mt-2 text-[15px] leading-relaxed";

          return (
            <Reveal key={service.title} delay={idx * 0.04}>
              <Link href="/services" className={cardClass}>
                <span className={iconClass}>
                  {serviceIcons[idx] ?? serviceIcons[0]}
                </span>
                <h3 className="font-display text-2xl font-semibold mt-auto pt-8">
                  {service.title}
                </h3>
                <p className={descClass}>{service.shortDescription}</p>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
