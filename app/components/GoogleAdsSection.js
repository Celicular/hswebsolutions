"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FaGoogle,
  FaArrowRight,
  FaMousePointer,
  FaChartLine,
  FaCog,
  FaBrain,
  FaLaptopCode,
} from "react-icons/fa";
import SectionTitle from "./SectionTitle";

const campaigns = [
  {
    id: "search",
    label: "Local Search",
    code: "SAMPLE // 01",
    summary: "High-intent search ads aimed at ready-to-call customers within your service radius.",
    metrics: [
      { k: "Sample CTR", v: "4.8%" },
      { k: "Conv. Rate", v: "12.3%" },
      { k: "Score", v: "78 / 100" },
    ],
    keywords: ["web development near me", "business website design", "custom web app"],
    bars: [42, 56, 63, 71, 68, 78, 84],
  },
  {
    id: "leads",
    label: "Lead Gen",
    code: "SAMPLE // 02",
    summary: "Dedicated landing pages paired with call tracking and form conversion optimization.",
    metrics: [
      { k: "Sample CTR", v: "3.9%" },
      { k: "Conv. Rate", v: "8.7%" },
      { k: "Score", v: "71 / 100" },
    ],
    keywords: ["IT consulting quote", "CRM integration service", "portal development"],
    bars: [35, 48, 52, 60, 65, 69, 74],
  },
  {
    id: "ecom",
    label: "E-Commerce",
    code: "SAMPLE // 03",
    summary: "Shopping and remarketing funnels structured to recover carts and scale ROAS.",
    metrics: [
      { k: "Sample CTR", v: "5.2%" },
      { k: "Conv. Rate", v: "15.1%" },
      { k: "Score", v: "92 / 100" },
    ],
    keywords: ["online store build", "ecommerce checkout", "product catalog ads"],
    bars: [50, 62, 70, 79, 86, 90, 96],
  },
];

const features = [
  { icon: <FaMousePointer />, text: "Precision keyword & location targeting" },
  { icon: <FaChartLine />, text: "Ongoing bid & waste-spend pruning" },
  { icon: <FaCog />, text: "Clean GA4 & form conversion tracking" },
  { icon: <FaBrain />, text: "Smart budget pacing & A/B ad copy" },
  { icon: <FaLaptopCode />, text: "Dedicated high-speed landing pages" },
];

const GoogleAdsSection = () => {
  const [activeId, setActiveId] = useState("search");
  const current = campaigns.find((c) => c.id === activeId) || campaigns[0];

  return (
    <section className="bg-main-alt border-t border-line py-20 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <SectionTitle
          index="08 / Performance Marketing"
          title="Drive qualified traffic with Google Ads"
          subtitle="A fast website works even harder with targeted acquisition. We structure campaigns, conversion tracking, and landing pages together."
          center
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 rounded-2xl bg-accent border border-line shadow-soft p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-ink-main">
                <FaGoogle className="text-loud text-base" />
                <span>Campaign Structure Preview</span>
              </div>
              <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                {current.code}
              </span>
            </div>

            <div
              className="mt-5 inline-flex flex-wrap gap-1.5 rounded-full bg-recessed border border-line p-1"
              role="tablist"
              aria-label="Campaign examples"
            >
              {campaigns.map((c) => {
                const isActive = activeId === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(c.id)}
                    className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-loud text-loud-ink shadow-soft"
                        : "text-ink-muted hover:text-ink-main"
                    }`}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>

            <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-ink-secondary">
              {current.summary}
            </p>

            <div className="mt-5 grid grid-cols-3 gap-3">
              {current.metrics.map((m) => (
                <div
                  key={m.k}
                  className="rounded-xl bg-recessed border border-line p-3.5 sm:p-4"
                >
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    {m.k}
                  </span>
                  <strong className="mt-1 block font-display text-lg sm:text-xl font-bold text-ink-main">
                    {m.v}
                  </strong>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-xl bg-recessed border border-line p-4 sm:p-5">
              <div className="mb-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                <span>Weekly Momentum (Illustrative)</span>
                <span>W1 - W7</span>
              </div>
              <div className="grid grid-cols-7 gap-2.5 sm:gap-3.5 h-36 sm:h-40 items-end pt-2">
                {current.bars.map((val, i) => {
                  const isLast = i === current.bars.length - 1;
                  return (
                    <div key={i} className="flex h-full flex-col items-center justify-end gap-2">
                      <span
                        className={`w-full rounded-t-lg transition-all duration-300 ${
                          isLast ? "bg-loud" : "bg-accent-2"
                        }`}
                        style={{ height: `${val}%` }}
                      />
                      <span className="font-mono text-[11px] text-ink-muted">W{i + 1}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {current.keywords.map((kw) => (
                <span
                  key={kw}
                  className="rounded-full bg-recessed border border-line px-3 py-1 font-mono text-xs text-ink-secondary"
                >
                  +{kw}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start">
            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink-main leading-tight">
              Boost Visibility. Track Every Rupee.
            </h3>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-ink-secondary">
              Instead of dumping clicks onto a slow homepage, we pair each ad group with focused landing copy, clear calls to action, and verifiable lead attribution.
            </p>
            <ul className="mt-6 w-full space-y-3">
              {features.map((f) => (
                <li
                  key={f.text}
                  className="flex items-center gap-3.5 text-sm sm:text-[15px] text-ink-secondary"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-loud-soft text-loud text-sm">
                    {f.icon}
                  </span>
                  <span>{f.text}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/contact?service=Google%20Ads"
              className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-loud hover:bg-loud-hover text-loud-ink font-semibold text-sm px-6 py-3.5 transition-colors"
            >
              <span>Request Free Ads Audit</span>
              <FaArrowRight />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GoogleAdsSection;
