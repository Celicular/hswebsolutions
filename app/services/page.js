import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ServicesHero from "./components/ServicesHero";
import ServicesCatalog from "./components/ServicesCatalog";
import ServicesHosting from "./components/ServicesHosting";
import ServicesFaq from "./components/ServicesFaq";
import ServicesCta from "./components/ServicesCta";

export const metadata = {
  title: "Services — HS Web Solutions",
  description: "Full-stack frontend, backend, database, CMS, automation, payment integration, and managed hosting services.",
};

export default function Services() {
  return (
    <div className="min-h-screen bg-main text-ink-main overflow-x-clip">
      <Navbar />
      <main className="flex flex-col">
        <ServicesHero />
        <ServicesCatalog />
        <ServicesHosting />
        <ServicesFaq />
        <ServicesCta />
      </main>
      <Footer />
    </div>
  );
}
