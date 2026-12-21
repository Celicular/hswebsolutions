"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import HydrateCard from "../../components/HydrateCard";

const categories = {
  CMS: [
    { name: "WordPress", desc: "Flexible publishing workflow with custom themes and clean plugins." },
    { name: "Drupal", desc: "Structured enterprise CMS for content-heavy organizations." },
    { name: "Joomla", desc: "Extensible content management platform for multi-role sites." },
  ],
  ECOMMERCE: [
    { name: "WooCommerce", desc: "Customizable WordPress storefront with full checkout control." },
    { name: "Magento", desc: "Heavy-duty catalog engine for multi-vendor retail operations." },
    { name: "Shopify", desc: "Hosted commerce platform for fast launches and POS sync." },
  ],
  DEVELOPER: [
    { name: "Git", desc: "Versioned source control and structured release workflows." },
    { name: "Node.js", desc: "Fast server runtime for APIs, bots, and background workers." },
    { name: "Docker", desc: "Containerized builds for repeatable staging and production." },
  ],
  MARKETING: [
    { name: "Google Analytics", desc: "Event, funnel, and conversion tracking via GA4." },
    { name: "Mailchimp", desc: "Email automation and subscriber list syncing." },
    { name: "HubSpot", desc: "CRM lead capture, pipelines, and follow-up sequences." },
  ],
};

export default function Integrations() {
  const [active, setActive] = useState("CMS");

  return (
    <section className="w-full bg-main text-ink-main py-20 lg:py-32 border-b border-line">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-[24%_1fr] gap-8 lg:gap-16 mb-14">
          <p className="text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink-muted">
            03 / Ecosystem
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
                Supported integrations.
              </h2>
              <p className="text-[1.04rem] lg:text-[1.12rem] text-ink-muted leading-relaxed max-w-[58ch]">
                Connect your website cleanly with the CMS, commerce, analytics, and developer tools you already use.
              </p>
            </div>

            <div
              className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-full bg-main-alt border border-line self-start xl:self-end shrink-0"
              role="tablist"
              aria-label="Integration categories"
            >
              {Object.keys(categories).map((cat) => {
                const isActive = active === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActive(cat)}
                    className={`relative px-4 sm:px-5 py-2.5 rounded-full text-[0.76rem] font-semibold tracking-[0.1em] uppercase transition-colors whitespace-nowrap ${
                      isActive
                        ? "text-white dark:text-[#041009]"
                        : "text-ink-secondary hover:text-ink-main"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="integrationsTabIndicator"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-[#05070c] dark:bg-loud"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7"
            >
              {categories[active].map((item, idx) => (
                <HydrateCard
                  key={`${active}-${item.name}`}
                  variant="origami"
                  index={idx}
                  delayStep={0.09}
                  amount={0.08}
                  className="rounded-2xl overflow-hidden"
                >
                  <article className="h-full flex flex-col justify-between min-h-[290px] rounded-2xl bg-main-alt border border-line p-8 sm:p-10 transition-colors hover:border-loud/50">
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-8">
                        <span className="w-12 h-12 rounded-xl bg-[#05070c] text-loud border border-white/10 font-display text-xl font-medium flex items-center justify-center shrink-0">
                          {item.name.charAt(0)}
                        </span>
                        <span className="font-mono text-[0.78rem] font-semibold text-ink-muted">
                          0{idx + 1}
                        </span>
                      </div>
                      <h3 className="font-display text-[1.7rem] lg:text-[2rem] font-medium tracking-tight text-ink-main mb-3">
                        {item.name}
                      </h3>
                      <p className="text-[0.98rem] text-ink-secondary leading-relaxed">
                        {item.desc}
                      </p>
                    </div>

                    <div className="pt-6 mt-8 border-t border-line flex items-center justify-between gap-4 text-[0.76rem] font-mono uppercase tracking-[0.1em] text-ink-muted">
                      <span>Quick Setup</span>
                      <span className="text-loud font-semibold">Maintained</span>
                    </div>
                  </article>
                </HydrateCard>
              ))}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 rounded-2xl bg-[#05070c] text-white border border-[#05070c] dark:border-white/15 px-7 py-6 sm:px-9"
        >
          <span className="text-[0.98rem] text-white/85">
            Need a custom webhook, ERP, or internal API connection?
          </span>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-loud hover:bg-loud-hover text-[#041009] text-[0.88rem] font-semibold transition-colors shrink-0 no-underline"
          >
            <span>Request Custom Integration</span>
            <FaArrowRight className="text-[0.72rem]" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
