import React from "react";
import { HeroSection } from "./HeroSection";
import { CoreServicesSection } from "./CoreServicesSection";
import { AiFeatureSection } from "./AiFeatureSection";
import { IndustriesSection } from "./IndustriesSection";
import { ProcessSection } from "./ProcessSection";
import { CtaBannerSection } from "./CtaBannerSection";

export function HomePage() {
  return (
    <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
      <HeroSection />
      <CoreServicesSection />
      <AiFeatureSection />
      <IndustriesSection />
      <ProcessSection />
      <CtaBannerSection />
    </div>
  );
}
