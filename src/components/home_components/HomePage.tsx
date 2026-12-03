import React from "react";
import { QuickDemoProvider } from "./QuickDemoModal";
import { HeroSection } from "./HeroSection";
import { TrustBarSection } from "./TrustBarSection";
import { CoreServicesSection } from "./CoreServicesSection";
import { ProductShowcaseSection } from "./ProductShowcaseSection";
import { AiFeatureSection } from "./AiFeatureSection";
import { CompareRoiSection } from "./CompareRoiSection";
import { FeaturedWorkSection } from "./FeaturedWorkSection";
import { MetricsSection } from "./MetricsSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { IndustriesSection } from "./IndustriesSection";
import { SecuritySection } from "./SecuritySection";
import { IntegrationsSection } from "./IntegrationsSection";
import { PricingSnapshotSection } from "./PricingSnapshotSection";
import { GlobalDeploySection } from "./GlobalDeploySection";
import { FaqSection } from "./FaqSection";
import { HeroGlobe } from "./HeroGlobe";
import { CtaBannerSection } from "./CtaBannerSection";

export function HomePage() {
  return (
    <QuickDemoProvider>
      <HeroSection />
      <TrustBarSection />
      <CoreServicesSection />
      <ProductShowcaseSection />
      <AiFeatureSection />
      <CompareRoiSection />
      <FeaturedWorkSection />
      <MetricsSection />
      <TestimonialsSection />
      <IndustriesSection />
      <SecuritySection />
      <IntegrationsSection />
      <PricingSnapshotSection />
      <GlobalDeploySection />
      <FaqSection />
      <HeroGlobe />
      <CtaBannerSection />
    </QuickDemoProvider>
  );
}
