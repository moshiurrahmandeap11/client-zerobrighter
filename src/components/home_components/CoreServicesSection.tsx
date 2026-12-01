"use client";

import React from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { servicesService } from "@/services/services.service";
import { Reveal } from "@/components/shared/Reveal";
import { Skeleton } from "@/components/ui/Skeleton";

interface FallbackService {
  title: string;
  shortDescription: string;
  priceLabel: string;
}

export function CoreServicesSection() {
  const t = useTranslations("servicesSection");
  const fallback = t.raw("fallback") as FallbackService[];

  const { data: apiServices, isLoading } = useQuery({
    queryKey: ["public-services-home"],
    queryFn: () => servicesService.getPublic(),
  });

  const hasApiServices = Array.isArray(apiServices) && apiServices.length > 0;

  return (
    <section className="border-b border-border py-20 md:py-24">
      <div className="mx-auto w-full px-5 sm:px-8 lg:w-9/12">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-normal tracking-tight text-foreground sm:text-3xl">
                {t("heading")}
              </h2>
              <p className="mt-2 text-base font-light text-muted-foreground">
                {t("subheading")}
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-normal text-foreground transition-opacity hover:opacity-75"
            >
              <span>{t("viewAll")}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        {isLoading ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-44 w-full" />
            ))}
          </div>
        ) : hasApiServices ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {apiServices.slice(0, 4).map((service, idx) => (
              <Reveal key={service.id} delay={idx * 0.05}>
                <Link
                  href={`/services/${service.slug}`}
                  className="flex h-full flex-col justify-between border border-border p-7 transition-opacity hover:opacity-75"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-xl font-normal text-foreground">
                        {service.title}
                      </h3>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-foreground" />
                    </div>
                    <p className="mt-3 text-sm leading-relaxed font-light text-muted-foreground">
                      {service.shortDescription || service.description}
                    </p>
                  </div>
                  {service.priceLabel && (
                    <p className="mt-6 text-xs font-normal text-foreground">
                      {service.priceLabel}
                    </p>
                  )}
                </Link>
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {fallback.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.05}>
                <Link
                  href="/services"
                  className="flex h-full flex-col justify-between border border-border p-7 transition-opacity hover:opacity-75"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-xl font-normal text-foreground">
                        {item.title}
                      </h3>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-foreground" />
                    </div>
                    <p className="mt-3 text-sm leading-relaxed font-light text-muted-foreground">
                      {item.shortDescription}
                    </p>
                  </div>
                  <p className="mt-6 text-xs font-normal text-foreground">
                    {item.priceLabel}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
