"use client";

import React from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { cmsService } from "@/services/cms.service";
import { servicesService } from "@/services/services.service";
import { contactService } from "@/services/contact.service";
import { uploadService } from "@/services/upload.service";

export function AdminOverview() {
  const t = useTranslations("admin.overview");

  const { data: cms } = useQuery({
    queryKey: ["admin-cms"],
    queryFn: () => cmsService.getAllAdmin(),
  });
  const { data: services } = useQuery({
    queryKey: ["admin-services"],
    queryFn: () => servicesService.getAllAdmin(),
  });
  const { data: contacts } = useQuery({
    queryKey: ["admin-contacts"],
    queryFn: () => contactService.getAll(),
  });
  const { data: media } = useQuery({
    queryKey: ["admin-media"],
    queryFn: () => uploadService.getAll(),
  });

  const stats = [
    { label: t("cmsCount"), value: cms?.length ?? 0 },
    { label: t("servicesCount"), value: services?.length ?? 0 },
    { label: t("contactsCount"), value: contacts?.length ?? 0 },
    { label: t("mediaCount"), value: media?.length ?? 0 },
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
