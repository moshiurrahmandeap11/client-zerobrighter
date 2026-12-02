"use client";

import React from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { servicesService } from "@/services/services.service";
import { Reveal } from "@/components/shared/Reveal";

interface FallbackService {
  title: string;
  shortDescription: string;
  priceLabel?: string;
}

export function CoreServicesSection() {
  const t = useTranslations("servicesSection");
  const fallback = t.raw("fallback") as FallbackService[];

  const { data: apiServices } = useQuery({
    queryKey: ["public-services-home"],
    queryFn: () => servicesService.getPublic(),
  });

  const hasApiServices = Array.isArray(apiServices) && apiServices.length > 0;

  const rows = hasApiServices
    ? apiServices.slice(0, 6).map((service, idx) => ({
        key: service.id,
        number: String(idx + 1).padStart(2, "0"),
        title: service.title,
        description: service.shortDescription || service.description,
        href: `/services/${service.slug}`,
      }))
    : fallback.map((item, idx) => ({
        key: item.title,
        number: String(idx + 1).padStart(2, "0"),
        title: item.title,
        description: item.shortDescription,
        href: "/services",
      }));

  return (
    <section id="services" className="py-20 border-t border-border">
      <div className="grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-wider text-foreground/50">
              {t("eyebrow")}
            </p>
            <h2 className="mt-3 font-display text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-foreground">
              {t("heading")}
            </h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              {t("subheading")}
            </p>
          </Reveal>
        </div>

        <ul className="lg:col-span-8 divide-y divide-border border-y border-border">
          {rows.map((row) => (
            <li key={row.key}>
              <Link
                href={row.href}
                className="grid md:grid-cols-12 gap-4 py-7 items-center transition-opacity hover:opacity-75"
              >
                <span className="md:col-span-1 font-display text-sm text-foreground/40">
                  {row.number}
                </span>
                <h3 className="md:col-span-4 font-display text-2xl font-semibold text-foreground">
                  {row.title}
                </h3>
                <p className="md:col-span-7 text-muted-foreground leading-relaxed">
                  {row.description}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
