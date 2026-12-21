import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BillingsHero from "./components/BillingsHero";
import ProposalTracker from "./components/ProposalTracker";
import PaymentMethods from "./components/PaymentMethods";
import Invoices from "./components/Invoices";
import PaymentTerms from "./components/PaymentTerms";
import SecurityInfo from "./components/SecurityInfo";
import BillingSupport from "./components/BillingSupport";

export const metadata = {
  title: "Payments & Billing - HS Web Solutions",
  description:
    "Secure and compliant payment methods, invoicing, and billing information for HS Web Solutions projects.",
};

export default function BillingsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-main text-ink-main overflow-x-clip">
      <Navbar />

      <main className="flex-1 flex flex-col w-full">
        <BillingsHero />
        <ProposalTracker />
        <PaymentMethods />
        <Invoices />
        <PaymentTerms />
        <SecurityInfo />
        <BillingSupport />
      </main>

      <Footer />
    </div>
  );
}
