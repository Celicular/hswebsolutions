import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import MultiStageEstimateForm from "../components/MultiStageEstimateForm";

export const metadata = {
  title: "Get a Project Estimate — HS Web Solutions",
  description: "Fill out our guided estimator to receive a detailed scope and quote for your web development project.",
};

export default function GetEstimatePage() {
  return (
    <div className="min-h-screen flex flex-col bg-main text-ink-main overflow-x-clip">
      <Navbar />
      <main className="flex-1 flex flex-col">
        <section className="relative bg-[#05070c] text-white overflow-hidden">
          <div className="relative min-h-[56vh] lg:min-h-[64vh] flex flex-col justify-end overflow-hidden">
            <div className="absolute inset-0">
              <img
                src="/images/redesign/process-call.jpg"
                alt="Project scope call"
                className="h-full w-full object-cover object-top opacity-75"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#05070c] via-[#05070c]/84 to-[#05070c]/20" />
              <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#05070c] to-transparent" />
            </div>

            <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-14 pt-36 sm:pt-44 lg:pt-48 pb-16 lg:pb-20">
              <div className="max-w-[780px]">
                <p className="text-[0.8rem] font-medium uppercase tracking-[0.16em] text-loud mb-5">
                  Guided Brief
                </p>
                <h1 className="font-display text-[clamp(2.8rem,5.4vw,5rem)] font-medium leading-[1.03] tracking-[-0.035em] text-white mb-6 max-w-[16ch]">
                  Get a project estimate.
                </h1>
                <p className="text-[1.06rem] lg:text-[1.15rem] text-white/75 leading-relaxed max-w-[54ch]">
                  Complete the steps below and our team will respond with a tailored plan, milestones, and fixed pricing.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full bg-main-alt border-t border-line py-20 lg:py-28">
          <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14">
            <div className="grid grid-cols-1 lg:grid-cols-[24%_1fr] gap-10 lg:gap-16 items-start">
              <aside className="flex flex-col gap-6 pb-8 lg:pb-0 border-b lg:border-b-0 border-line">
                <p className="text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink-muted">
                  Estimator
                </p>
                <div className="space-y-4">
                  <p className="font-display text-[1.5rem] font-medium leading-snug text-ink-main">
                    Five concise steps to a clear quote.
                  </p>
                  <p className="text-[0.95rem] text-ink-muted leading-relaxed">
                    Tell us about your pages, stack preferences, integrations, and timeline. We review every brief personally.
                  </p>
                  <div className="pt-5 border-t border-line space-y-2 text-[0.92rem] text-ink-secondary">
                    <p>+91 9942868093</p>
                    <p className="break-all">hsg090907.jsr@gmail.com</p>
                    <p className="text-ink-muted">Adityapur, Jamshedpur, Jharkhand 831013</p>
                  </div>
                </div>
              </aside>

              <div className="rounded-2xl bg-main border border-line p-7 sm:p-10 lg:p-12 shadow-soft">
                <MultiStageEstimateForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
