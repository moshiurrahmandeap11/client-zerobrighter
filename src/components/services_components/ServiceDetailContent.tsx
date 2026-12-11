"use client";

import React from "react";
import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { servicesService } from "@/services/services.service";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";

export function ServiceDetailContent({ slug }: { slug: string }) {
  const t = useTranslations("pages.services");

  const {
    data: service,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["public-service-detail", slug],
    queryFn: () => servicesService.getBySlugOrId(slug),
    retry: false,
  });

  if (isLoading) {
    return (
      <div className="mx-auto w-full px-5 py-20 sm:px-8 lg:w-9/12">
        <Skeleton className="h-10 w-2/3" />
        <Skeleton className="mt-4 h-36 w-full" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="mx-auto w-full px-5 py-20 sm:px-8 lg:w-9/12">
        <p className="text-base font-light text-muted-foreground">
          {t("loadError")}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button variant="outline" onClick={() => refetch()}>
            {t("retry")}
          </Button>
          <Link href="/services">
            <Button variant="outline" icon={<ArrowLeft className="h-4 w-4" />}>
              {t("back")}
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="mx-auto w-full px-5 py-20 sm:px-8 lg:w-9/12">
        <p className="text-base font-light text-muted-foreground">
          {t("empty")}
        </p>
        <Link href="/services" className="mt-6 inline-block">
          <Button variant="outline" icon={<ArrowLeft className="h-4 w-4" />}>
            {t("back")}
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <article className="py-16 md:py-24">
      <div className="mx-auto w-full px-5 sm:px-8 lg:w-9/12">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-sm font-normal text-muted-foreground transition-opacity hover:opacity-75"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t("back")}</span>
        </Link>

        <h1 className="mt-8 text-3xl font-normal tracking-tight text-foreground sm:text-5xl">
          {service.title}
        </h1>
        {service.priceLabel && (
          <p className="mt-3 text-base font-light text-muted-foreground">
            {service.priceLabel}
          </p>
        )}

        {service.coverImageUrl && (
          <div className="mt-8 overflow-hidden border border-border">
            <Image
              src={service.coverImageUrl}
              alt={service.title}
              width={1200}
              height={680}
              className="max-h-[420px] w-full object-cover"
            />
          </div>
        )}

        <p className="mt-8 whitespace-pre-line text-base leading-relaxed font-light text-foreground">
          {service.description}
        </p>

        {service.features?.length > 0 && (
          <div className="mt-10 border-t border-border pt-8">
            <h2 className="text-lg font-normal text-foreground">
              {t("featuresHeading")}
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {service.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm font-light text-foreground"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-12 border-t border-border pt-8">
          <Link href="/contact">
            <Button size="lg">{t("inquire")}</Button>
          </Link>
        </div>
      </div>
    </article>
  );
}
