import React from "react";
import { ServiceDetailContent } from "@/components/services_components/ServiceDetailContent";

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ServiceDetailContent slug={slug} />;
}
