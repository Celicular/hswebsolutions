"use client";

import Link from "next/link";
import { FaArrowRight, FaRocket } from "react-icons/fa";

const CTABanner = () => {
  return (
    <section className="bg-main-alt border-t border-line py-20 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="mx-auto max-w-[780px] rounded-2xl bg-accent border border-line shadow-soft px-7 py-12 sm:px-14 sm:py-16 text-center">
          <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-loud-soft text-loud text-lg">
            <FaRocket />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink-main">
            Ready to start a new build?
          </h2>
          <p className="mx-auto mt-4 max-w-[540px] text-sm sm:text-base leading-relaxed text-ink-secondary">
            Walk through our guided estimator in two minutes to get a structured scope and clear timeline for your project.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 rounded-full bg-loud hover:bg-loud-hover text-loud-ink font-semibold text-sm px-7 py-3.5 transition-colors"
            >
              <span>Launch Project Estimator</span>
              <FaArrowRight />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full bg-recessed hover:bg-accent-2 border border-line-strong text-ink-main font-semibold text-sm px-7 py-3.5 transition-colors"
            >
              <span>Browse Services</span>
            </Link>
          </div>
          <p className="mt-6 text-xs text-ink-muted">
            Already have a proposal?{" "}
            <Link
              href="/billings"
              className="font-medium text-loud hover:text-loud-hover transition-colors"
            >
              Track Proposal
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTABanner;
