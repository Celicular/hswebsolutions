import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutIntro from "./components/AboutIntro";
import ServicesAccordion from "./components/ServicesAccordion";
import CaseStudies from "./components/CaseStudies";
import ProcessShowcase from "./components/ProcessShowcase";
import TeamMosaic from "./components/TeamMosaic";
import StandardsAccordion from "./components/StandardsAccordion";
import TestimonialsBento from "./components/TestimonialsBento";
import FaqSection from "./components/FaqSection";
import ContactSplit from "./components/ContactSplit";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-main text-ink-main overflow-x-clip">
      <Navbar />
      <main className="flex flex-col">
        <Hero />
        <AboutIntro />
        <ServicesAccordion />
        <CaseStudies />
        <ProcessShowcase />
        <TeamMosaic />
        <StandardsAccordion />
        <TestimonialsBento />
        <FaqSection />
        <ContactSplit />
      </main>
      <Footer />
    </div>
  );
}
