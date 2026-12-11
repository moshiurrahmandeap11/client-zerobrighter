"use client";

import React from "react";
import { useQuery } from "@tanstack/react-query";
import { cmsService } from "@/services/cms.service";
import { CmsSection } from "@/types";
import { HeroGlobe } from "./HeroGlobe";
import { HeroSection } from "./HeroSection";
import { CoreServicesSection } from "./CoreServicesSection";
import { AiFeatureSection } from "./AiFeatureSection";
import { IndustriesSection } from "./IndustriesSection";
import { ProcessSection } from "./ProcessSection";
import { CtaBannerSection } from "./CtaBannerSection";

export function HomePage() {
  const { data: cmsSections } = useQuery({
    queryKey: ["public-cms", "home"],
    queryFn: () => cmsService.getPublished("home"),
    retry: false,
  });

  const byKey = new Map<string, CmsSection>(
    (cmsSections ?? []).map((s) => [s.key, s])
  );

  return (
    <>
      <div className="mx-auto w-full px-5 sm:px-8 lg:w-9/12">
        <HeroSection section={byKey.get("hero")} />
        <CoreServicesSection />
        <AiFeatureSection section={byKey.get("ai")} />
        <IndustriesSection />
        <ProcessSection />
      </div>
      <HeroGlobe />
      <div className="mx-auto w-full px-5 sm:px-8 lg:w-9/12">
        <CtaBannerSection section={byKey.get("cta")} />
      </div>
    </>
  );
}
