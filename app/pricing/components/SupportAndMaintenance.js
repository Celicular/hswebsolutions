"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FaCheck, FaArrowRight } from "react-icons/fa";
import HydrateCard from "../../components/HydrateCard";

const tiers = [
  {
    id: "basic",
    name: "Basic Care",
    monthly: 499,
    yearly: 4999,
    desc: "Essential upkeep for small brochure sites with standard response times.",
    sla: "48 hours",
    uptime: "99.5%",
    features: ["Email support", "Bug fixes", "Monthly security updates", "Performance monitoring"],
  },
  {
    id: "standard",
    name: "Standard Care",
    monthly: 999,
    yearly: 9999,
    recommended: true,
    desc: "Proactive monitoring, faster turnarounds, and routine content edits.",
    sla: "24 hours",
    uptime: "99.8%",
    features: ["Email & phone support", "Priority bug fixes", "Weekly security updates", "Performance optimization", "Content updates", "Monthly backups"],
  },
  {
    id: "premium",
    name: "Premium Care",
    monthly: 2499,
    yearly: 24999,
    desc: "Priority SLA coverage with daily scans, snapshots, and direct escalation.",
    sla: "4 hours",
    uptime: "99.9%",
    features: ["24/7 priority support", "Emergency bug fixes", "Daily security scans", "Advanced speed tuning", "Unlimited content edits", "Daily backups", "Dedicated contact"],
  },
];

const billingOptions = [
  { id: "monthly", label: "Monthly" },
  { id: "yearly", label: "Yearly (Save 15%)" },
];

export default function SupportAndMaintenance() {
  const [period, setPeriod] = useState("monthly");

  return (
    <section className="w-full bg-main-alt text-ink-main py-20 lg:py-32 border-b border-line">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-[24%_1fr] gap-8 lg:gap-16 mb-14">
          <p className="text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink-muted">
            04 / Care Plans
          </p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col xl:flex-row xl:items-end justify-between gap-8"
          >
            <div>
              <h2 className="font-display text-[clamp(2.3rem,4.5vw,4.1rem)] font-medium leading-[1.06] tracking-[-0.032em] text-ink-main max-w-[16ch] mb-4">
                Support &amp; maintenance.
              </h2>
              <p className="text-[1.04rem] lg:text-[1.12rem] text-ink-muted leading-relaxed max-w-[54ch]">
                Keep your website fast, secure, and updated long after launch day.
              </p>
            </div>

            <div
              className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-full bg-main border border-line self-start xl:self-end shrink-0"
              role="tablist"
              aria-label="Billing cycle"
            >
              {billingOptions.map((opt) => {
                const isActive = period === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setPeriod(opt.id)}
                    className={`relative px-5 py-2.5 rounded-full text-[0.88rem] transition-colors whitespace-nowrap ${
                      isActive
                        ? "text-white dark:text-[#041009] font-semibold"
                        : "text-ink-secondary hover:text-ink-main font-medium"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="billingPeriodIndicator"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-[#05070c] dark:bg-loud"
                      />
                    )}
                    <span className="relative z-10">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {tiers.map((tier, idx) => {
            const isRecommended = Boolean(tier.recommended);
            const priceValue = period === "monthly" ? tier.monthly : tier.yearly;
            return (
              <HydrateCard
                key={tier.id}
                variant={isRecommended ? "vault" : "diagonal"}
                index={idx}
                delayStep={0.1}
                className="rounded-2xl overflow-hidden"
              >
                <article
                  className={`relative h-full overflow-hidden flex flex-col rounded-2xl p-8 sm:p-10 transition-colors ${
                    isRecommended
                      ? "bg-[#05070c] text-white border border-[#05070c] dark:border-loud/50 shadow-elev"
                      : "bg-main text-ink-main border border-line hover:border-line-strong"
                  }`}
                >
                {isRecommended && (
                  <div className="absolute top-0 inset-x-0 h-[3px] bg-loud" />
                )}

                <div className="mb-6">
                  <span
                    className={`block text-[0.72rem] font-mono font-semibold tracking-[0.14em] uppercase mb-3 ${
                      isRecommended ? "text-loud" : "text-ink-muted"
                    }`}
                  >
                    {isRecommended ? "Most Popular" : "Maintenance Plan"}
                  </span>
                  <h3
                    className={`font-display text-[1.9rem] lg:text-[2.2rem] font-medium tracking-tight mb-5 ${
                      isRecommended ? "text-white" : "text-ink-main"
                    }`}
                  >
                    {tier.name}
                  </h3>

                  <div className="h-[3.75rem] flex items-baseline gap-1.5 mb-4 overflow-hidden">
                    <span
                      className={`text-xl font-medium ${
                        isRecommended ? "text-loud/80" : "text-ink-muted"
                      }`}
                    >
                      ₹
                    </span>
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={`${tier.id}-${period}`}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.22 }}
                        className={`font-display text-[3.1rem] lg:text-[3.6rem] font-medium leading-none tracking-tight tabular-nums ${
                          isRecommended ? "text-loud" : "text-ink-main"
                        }`}
                      >
                        {priceValue.toLocaleString("en-IN")}
                      </motion.span>
                    </AnimatePresence>
                    <span
                      className={`text-[0.9rem] ${
                        isRecommended ? "text-white/55" : "text-ink-muted"
                      }`}
                    >
                      /{period === "monthly" ? "mo" : "yr"}
                    </span>
                  </div>

                  <p
                    className={`text-[0.95rem] leading-relaxed ${
                      isRecommended ? "text-white/75" : "text-ink-muted"
                    }`}
                  >
                    {tier.desc}
                  </p>
                </div>

                <div
                  className={`grid grid-cols-2 gap-5 border-t border-b py-5 mb-7 ${
                    isRecommended ? "border-white/12" : "border-line"
                  }`}
                >
                  <div>
                    <span
                      className={`block text-[0.68rem] font-mono uppercase tracking-[0.12em] mb-1 ${
                        isRecommended ? "text-white/55" : "text-ink-muted"
                      }`}
                    >
                      Response
                    </span>
                    <strong
                      className={`text-[0.98rem] font-semibold ${
                        isRecommended ? "text-loud" : "text-ink-main"
                      }`}
                    >
                      {tier.sla}
                    </strong>
                  </div>
                  <div
                    className={`pl-5 border-l ${
                      isRecommended ? "border-white/12" : "border-line"
                    }`}
                  >
                    <span
                      className={`block text-[0.68rem] font-mono uppercase tracking-[0.12em] mb-1 ${
                        isRecommended ? "text-white/55" : "text-ink-muted"
                      }`}
                    >
                      Uptime
                    </span>
                    <strong
                      className={`text-[0.98rem] font-semibold ${
                        isRecommended ? "text-loud" : "text-ink-main"
                      }`}
                    >
                      {tier.uptime}
                    </strong>
                  </div>
                </div>

                <ul className="flex flex-col gap-3 mb-9 flex-1">
                  {tier.features.map((f) => (
                    <li
                      key={f}
                      className={`flex items-center gap-3 text-[0.92rem] ${
                        isRecommended ? "text-white/85" : "text-ink-secondary"
                      }`}
                    >
                      <FaCheck className="text-[0.7rem] text-loud shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/contact?plan=${encodeURIComponent(tier.name)}`}
                  className={`inline-flex items-center justify-center gap-2.5 w-full py-3.5 px-6 rounded-full text-[0.9rem] font-semibold transition-colors no-underline ${
                    isRecommended
                      ? "bg-loud hover:bg-loud-hover text-[#041009]"
                      : "bg-[#05070c] text-white hover:bg-loud hover:text-[#041009] dark:bg-accent dark:border dark:border-line-strong dark:hover:bg-loud dark:hover:border-loud dark:hover:text-[#041009]"
                  }`}
                >
                  <span>Choose {tier.name}</span>
                  <FaArrowRight className="text-[0.72rem]" />
                </Link>
                </article>
              </HydrateCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
