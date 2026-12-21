import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AboutHero from "./components/AboutHero";
import Timeline from "./components/Timeline";
import CoreValues from "./components/CoreValues";
import TechStack from "./components/TechStack";
import StatsCounter from "../components/StatsCounter";
import ContactCTA from "./components/ContactCTA";

export const metadata = {
  title: "About Us — HS Web Solutions",
  description: "Meet the engineering studio behind HS Web Solutions — our journey, values, and modern technology stack.",
};

export default function About() {
  return (
    <div className="min-h-screen bg-main text-ink-main overflow-x-clip">
      <Navbar />
      <main className="flex flex-col">
        <AboutHero />
        <Timeline />
        <CoreValues />
        <TechStack />
        <StatsCounter />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}
