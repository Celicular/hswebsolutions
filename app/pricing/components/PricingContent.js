"use client";

import { useState, useEffect, Suspense } from "react";
import PricingHero from "./PricingHero";
import HostingPlans from "./HostingPlans";
import TechnologyTiers from "./TechnologyTiers";
import Integrations from "./Integrations";
import SupportAndMaintenance from "./SupportAndMaintenance";
import PricingCTA from "./PricingCTA";
import Loading from "./Loading";

export default function PricingContent() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-main">
        <div className="h-9 w-9 animate-spin rounded-full border-3 border-line-strong border-t-loud" />
      </div>
    );
  }

  return (
    <Suspense fallback={<Loading />}>
      <PricingHero />
      <HostingPlans />
      <TechnologyTiers />
      <Integrations />
      <SupportAndMaintenance />
      <PricingCTA />
    </Suspense>
  );
}
