import { Suspense } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BlogHero from "./components/BlogHero";
import BlogGrid from "./components/BlogGrid";
import EstimateCallout from "./components/EstimateCallout";

export const metadata = {
  title: "Blog — HS Web Solutions",
  description: "Articles, engineering notes, and insights on web development, design, SEO, and performance.",
};

export default function BlogPage() {
  return (
    <div className="min-h-screen flex flex-col bg-main text-ink-main overflow-x-clip">
      <Navbar />
      <main className="flex-1 flex flex-col">
        <BlogHero />
        <section className="w-full bg-main border-t border-line py-20 lg:py-28">
          <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14">
            <div className="grid grid-cols-1 lg:grid-cols-[24%_1fr] gap-6 lg:gap-16 mb-14">
              <p className="text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink-muted">
                01 / Archive
              </p>
              <div>
                <h2 className="font-display text-[clamp(2.2rem,4.2vw,3.6rem)] font-medium leading-[1.06] tracking-[-0.032em] text-ink-main mb-4">
                  Latest articles.
                </h2>
                <p className="text-[1.04rem] lg:text-[1.12rem] text-ink-muted leading-relaxed max-w-[54ch]">
                  Practical notes on architecture, Core Web Vitals, UI clarity, and search visibility.
                </p>
              </div>
            </div>
            <Suspense
              fallback={
                <div className="rounded-2xl bg-main-alt border border-line p-12 text-center text-ink-muted text-sm">
                  Loading articles...
                </div>
              }
            >
              <BlogGrid />
            </Suspense>
          </div>
        </section>
        <EstimateCallout />
      </main>
      <Footer />
    </div>
  );
}
