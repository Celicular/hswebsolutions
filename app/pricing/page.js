import { Suspense } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PricingHero from './components/PricingHero';
import HostingPlans from './components/HostingPlans';
import TechnologyTiers from './components/TechnologyTiers';
import Integrations from './components/Integrations';
import SupportAndMaintenance from './components/SupportAndMaintenance';
import PricingCTA from './components/PricingCTA';
import Loading from './components/Loading';

export const metadata = {
  title: 'Pricing - HS Web Solutions',
  description: 'Affordable and transparent pricing for web development, hosting, and maintenance services.'
};

export default function PricingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-main text-ink-main overflow-x-clip">
      <Navbar />

      <main className="flex-1 w-full flex flex-col">
        <PricingHero />

        <Suspense fallback={<Loading />}>
          <HostingPlans />
        </Suspense>

        <Suspense fallback={<Loading />}>
          <TechnologyTiers />
        </Suspense>

        <Suspense fallback={<Loading />}>
          <Integrations />
        </Suspense>

        <Suspense fallback={<Loading />}>
          <SupportAndMaintenance />
        </Suspense>

        <PricingCTA />
      </main>

      <Footer />
    </div>
  );
}
