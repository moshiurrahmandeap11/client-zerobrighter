import React from "react";
import { HeroSection } from "./HeroSection";
import { TrustBarSection } from "./TrustBarSection";
import { FeaturedWorkSection } from "./FeaturedWorkSection";
import { CoreServicesSection } from "./CoreServicesSection";
import { ProcessSection } from "./ProcessSection";
import { MetricsSection } from "./MetricsSection";
import { TechStackSection } from "./TechStackSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { FaqSection } from "./FaqSection";
import { CtaBannerSection } from "./CtaBannerSection";

export function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBarSection />
      <FeaturedWorkSection />
      <CoreServicesSection />
      <ProcessSection />
      <MetricsSection />
      <TechStackSection />
      <TestimonialsSection />
      <FaqSection />
      <CtaBannerSection />
    </>
  );
}
