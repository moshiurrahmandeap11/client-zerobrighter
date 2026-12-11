"use client";

import React from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { cmsService } from "@/services/cms.service";
import { servicesService } from "@/services/services.service";
import { contactService } from "@/services/contact.service";
import { uploadService } from "@/services/upload.service";
import { Skeleton } from "@/components/ui/Skeleton";
import { Button } from "@/components/ui/Button";

export function AdminOverview() {
  const t = useTranslations("admin.overview");
  const tCommon = useTranslations("admin.common");

  const cmsQuery = useQuery({
    queryKey: ["admin-cms"],
    queryFn: () => cmsService.getAllAdmin(),
  });
  const servicesQuery = useQuery({
    queryKey: ["admin-services"],
    queryFn: () => servicesService.getAllAdmin(),
  });
  const contactsQuery = useQuery({
    queryKey: ["admin-contacts"],
    queryFn: () => contactService.getAll(),
  });
  const mediaQuery = useQuery({
    queryKey: ["admin-media"],
    queryFn: () => uploadService.getAll(),
  });

  const isLoading =
    cmsQuery.isLoading ||
    servicesQuery.isLoading ||
    contactsQuery.isLoading ||
    mediaQuery.isLoading;

  const isError =
    cmsQuery.isError ||
    servicesQuery.isError ||
    contactsQuery.isError ||
    mediaQuery.isError;

  const handleRetry = () => {
    cmsQuery.refetch();
    servicesQuery.refetch();
    contactsQuery.refetch();
    mediaQuery.refetch();
  };

  if (isLoading) {
    return (
      <div className="space-y-8">
        <Skeleton className="h-8 w-56" />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-28 w-full" />
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="space-y-4 rounded-md border border-border p-8 text-center">
        <p className="text-sm text-muted-foreground">{tCommon("loadError")}</p>
        <Button variant="outline" size="sm" onClick={handleRetry}>
          {tCommon("retry")}
        </Button>
      </div>
    );
  }

  const stats = [
    { label: t("cmsCount"), value: cmsQuery.data?.length ?? 0 },
    { label: t("servicesCount"), value: servicesQuery.data?.length ?? 0 },
    { label: t("contactsCount"), value: contactsQuery.data?.length ?? 0 },
    { label: t("mediaCount"), value: mediaQuery.data?.length ?? 0 },
  ];

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-normal text-foreground">{t("heading")}</h1>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="border border-border p-6">
            <p className="text-sm font-light text-muted-foreground">
              {stat.label}
            </p>
            <p className="mt-3 text-3xl font-normal text-foreground">
              {stat.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
