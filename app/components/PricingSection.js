"use client";

import { useState } from "react";
import Link from "next/link";
import { FaCheck, FaInfoCircle, FaArrowRight } from "react-icons/fa";
import SectionTitle from "./SectionTitle";

const tooltipContent = {
  cms: "Content Management System — edit pages, posts, or inventory without touching code.",
  responsive: "Fluid layouts engineered to work smoothly across phones, tablets, and desktops.",
  crm: "Customer Relationship Management — route leads and client histories into one workflow.",
};

const plans = [
  {
    id: "starter",
    tier: "TIER 01 · BASIC",
    name: "Starter",
    price: "25,000",
    currency: "₹",
    stack: "HTML / CSS / JS / Responsive Grid",
    note: "Best for small businesses launching a fast, credible online presence.",
    cta: "Start With Starter",
    features: [
      { label: "Up to 5 structured pages" },
      { label: "Responsive mobile-first layout", tip: "responsive" },
      { label: "Validated contact & inquiry form" },
      { label: "Technical SEO baseline" },
      { label: "Social & maps integration" },
    ],
  },
  {
    id: "professional",
    tier: "TIER 02 · RECOMMENDED",
    name: "Professional",
    price: "45,000",
    currency: "₹",
    featured: true,
    stack: "React.js · Next.js · Node.js · SQL",
    note: "Ideal for growing teams needing dynamic pages, CMS, or e-commerce.",
    cta: "Select Professional",
    features: [
      { label: "Dynamic web application (up to 10 pages)" },
      { label: "Custom CMS & admin controls", tip: "cms" },
      { label: "E-commerce & Razorpay checkout ready" },
      { label: "Performance & Core Web Vitals tuning" },
      { label: "3 months post-launch support" },
    ],
  },
  {
    id: "custom",
    tier: "TIER 03 · ENTERPRISE",
    name: "Custom Solution",
    price: "Custom Quote",
    stack: "Full-Stack · Cloud APIs · Automation",
    note: "For portals, multi-role workflows, custom billing, or complex integrations.",
    cta: "Request Custom Scope",
    features: [
      { label: "Architecture tailored to your workflow" },
      { label: "CRM & third-party API integrations", tip: "crm" },
      { label: "Role-based auth & security controls" },
      { label: "Custom invoicing & proposal systems" },
      { label: "Priority SLA & maintenance retainer" },
    ],
  },
];

const PricingSection = ({ id }) => {
  const [activeTooltip, setActiveTooltip] = useState(null);

  return (
    <section className="bg-main border-t border-line py-20 lg:py-24" id={id}>
      <div className="max-w-[1200px] mx-auto px-6">
        <SectionTitle
          index="09 / Pricing Ledger"
          title="Transparent starting tiers"
          subtitle="Clear investment ranges before we kick off. Every project receives a written scope sheet and milestone schedule."
          center
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan) => (
            <article
              key={plan.id}
              className={`relative flex flex-col rounded-2xl bg-accent border p-7 sm:p-8 transition-colors duration-200 ${
                plan.featured
                  ? "border-loud shadow-elev"
                  : "border-line shadow-soft hover:border-line-strong"
              }`}
            >
              <div className="border-b border-line pb-6">
                <span
                  className={`block font-mono text-xs font-medium uppercase tracking-wider ${
                    plan.featured ? "text-loud" : "text-ink-muted"
                  }`}
                >
                  {plan.tier}
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold text-ink-main">
                  {plan.name}
                </h3>
                <div className="mt-4 flex min-h-[44px] items-baseline gap-1">
                  {plan.currency && (
                    <span className="text-xl font-semibold text-ink-muted">
                      {plan.currency}
                    </span>
                  )}
                  <span
                    className={`font-display font-bold tracking-tight text-ink-main ${
                      plan.currency ? "text-4xl" : "text-3xl"
                    }`}
                  >
                    {plan.price}
                  </span>
                </div>
                <div className="mt-3 font-mono text-xs text-ink-muted">
                  {plan.stack}
                </div>
              </div>

              <ul className="mt-6 flex-1 space-y-3.5">
                {plan.features.map((f) => (
                  <li
                    key={f.label}
                    className="flex items-start gap-2.5 text-sm leading-snug text-ink-secondary"
                  >
                    <FaCheck className="mt-0.5 shrink-0 text-xs text-loud" />
                    <span>{f.label}</span>
                    {f.tip && (
                      <button
                        type="button"
                        aria-label={`More info about ${f.tip}`}
                        onClick={() =>
                          setActiveTooltip((prev) => (prev === f.tip ? null : f.tip))
                        }
                        className="relative ml-auto mt-0.5 inline-flex shrink-0 items-center justify-center text-ink-muted hover:text-loud transition-colors"
                      >
                        <FaInfoCircle />
                        {activeTooltip === f.tip && (
                          <span className="absolute bottom-full right-0 z-20 mb-2 w-60 rounded-xl bg-main-alt border border-line-strong shadow-elev p-3 text-left text-xs leading-relaxed text-ink-secondary">
                            {tooltipContent[f.tip]}
                          </span>
                        )}
                      </button>
                    )}
                  </li>
                ))}
              </ul>

              <p className="mt-6 border-t border-line pt-5 text-xs leading-relaxed text-ink-muted">
                {plan.note}
              </p>

              <Link
                href={`/contact?plan=${encodeURIComponent(plan.name)}`}
                className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full font-semibold text-sm px-6 py-3.5 transition-colors ${
                  plan.featured
                    ? "bg-loud hover:bg-loud-hover text-loud-ink"
                    : "bg-recessed hover:bg-accent-2 border border-line-strong text-ink-main"
                }`}
              >
                <span>{plan.cta}</span>
                <FaArrowRight />
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-ink-muted">
          <span>* Final quotes vary with custom features, content volume, and timeline.</span>
          <Link
            href="/pricing"
            className="whitespace-nowrap font-medium text-loud hover:text-loud-hover transition-colors"
          >
            View full hosting, tech & maintenance breakdown →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
