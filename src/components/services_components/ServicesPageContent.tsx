"use client";

import React from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { servicesService } from "@/services/services.service";
import { PageHeader } from "@/components/shared/PageHeader";
import { Reveal } from "@/components/shared/Reveal";
import { Skeleton } from "@/components/ui/Skeleton";

interface FallbackService {
  title: string;
  shortDescription: string;
  priceLabel: string;
}

export function ServicesPageContent() {
  const t = useTranslations("pages.services");
  const tSec = useTranslations("servicesSection");
  const fallback = tSec.raw("fallback") as FallbackService[];

  const { data: apiServices, isLoading } = useQuery({
    queryKey: ["public-services"],
    queryFn: () => servicesService.getPublic(),
  });

  const hasApiServices = Array.isArray(apiServices) && apiServices.length > 0;

  return (
    <>
      <PageHeader title={t("title")} subtitle={t("subtitle")} />
      <section className="py-16 md:py-24">
        <div className="mx-auto w-full px-5 sm:px-8 lg:w-9/12">
          {isLoading ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {[0, 1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-52 w-full" />
              ))}
            </div>
          ) : hasApiServices ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {apiServices.map((service, idx) => (
                <Reveal key={service.id} delay={idx * 0.05}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="flex h-full flex-col justify-between border border-border p-8 transition-opacity hover:opacity-75"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <h2 className="text-xl font-normal text-foreground">
                          {service.title}
                        </h2>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-foreground" />
                      </div>
                      <p className="mt-3 text-sm leading-relaxed font-light text-muted-foreground">
                        {service.shortDescription || service.description}
                      </p>
                      {service.features?.length > 0 && (
                        <ul className="mt-5 space-y-1.5 border-t border-border pt-4 text-xs font-light text-muted-foreground">
                          {service.features.slice(0, 4).map((feat) => (
                            <li key={feat}>{feat}</li>
                          ))}
                        </ul>
                      )}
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
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {fallback.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 0.05}>
                  <div className="flex h-full flex-col justify-between border border-border p-8">
                    <div>
                      <h2 className="text-xl font-normal text-foreground">
                        {item.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed font-light text-muted-foreground">
                        {item.shortDescription}
                      </p>
                    </div>
                    <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                      {item.priceLabel ? (
                        <span className="text-xs font-normal text-foreground">
                          {item.priceLabel}
                        </span>
                      ) : (
                        <span />
                      )}
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-1 text-xs font-normal text-foreground transition-opacity hover:opacity-75"
                      >
                        <span>{t("inquire")}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
