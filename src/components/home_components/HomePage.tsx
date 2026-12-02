import React from "react";
import { HeroGlobe } from "./HeroGlobe";
import { HeroSection } from "./HeroSection";
import { CoreServicesSection } from "./CoreServicesSection";
import { AiFeatureSection } from "./AiFeatureSection";
import { IndustriesSection } from "./IndustriesSection";
import { ProcessSection } from "./ProcessSection";
import { CtaBannerSection } from "./CtaBannerSection";

export function HomePage() {
  return (
    <>
      <div className="mx-auto w-full px-5 sm:px-8 lg:w-9/12">
        <HeroSection />
        <CoreServicesSection />
        <AiFeatureSection />
        <IndustriesSection />
        <ProcessSection />
      </div>
      <HeroGlobe />
      <div className="mx-auto w-full px-5 sm:px-8 lg:w-9/12">
        <CtaBannerSection />
      </div>
    </>
  );
}
