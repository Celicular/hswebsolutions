"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowRight, FaCheck, FaTimes } from "react-icons/fa";
import HydrateCard from "../../components/HydrateCard";

const plans = {
  shared: [
    { name: "Basic", price: 299, specs: { Bandwidth: "10 GB", Storage: "20 GB SSD", Domains: "1 Domain", Support: "Email Support", Uptime: "99.9%", Backups: "Weekly", SSL: "Free Basic SSL", CDN: "Not Included" } },
    { name: "Standard", price: 499, popular: true, specs: { Bandwidth: "Unlimited", Storage: "100 GB SSD", Domains: "5 Domains", Support: "24/7 Chat Support", Uptime: "99.95%", Backups: "Daily", SSL: "Free Standard SSL", CDN: "Basic CDN" } },
    { name: "Premium", price: 799, specs: { Bandwidth: "Unlimited", Storage: "250 GB SSD", Domains: "Unlimited", Support: "Priority Support", Uptime: "99.99%", Backups: "Daily + Archive", SSL: "Wildcard SSL", CDN: "Advanced CDN" } },
  ],
  vps: [
    { name: "Starter VPS", price: 999, specs: { Bandwidth: "2 TB", Storage: "50 GB SSD", CPU: "2 vCPU", RAM: "4 GB", Support: "24/7 Tech Support", Uptime: "99.95%", Backups: "Weekly", Root: "Yes" } },
    { name: "Business VPS", price: 1999, popular: true, specs: { Bandwidth: "3 TB", Storage: "100 GB SSD", CPU: "4 vCPU", RAM: "8 GB", Support: "Priority Support", Uptime: "99.99%", Backups: "Daily", Root: "Yes" } },
    { name: "Enterprise VPS", price: 3499, specs: { Bandwidth: "5 TB", Storage: "200 GB SSD", CPU: "8 vCPU", RAM: "16 GB", Support: "Dedicated Team", Uptime: "99.99%", Backups: "Daily + Archive", Root: "Yes" } },
  ],
  dedicated: [
    { name: "Performance", price: 4999, specs: { Bandwidth: "10 TB", Storage: "500 GB SSD", CPU: "Xeon 4-Core", RAM: "16 GB", Support: "24/7 Priority", Uptime: "99.99%", Backups: "Daily", DDoS: "Basic" } },
    { name: "Professional", price: 7999, popular: true, specs: { Bandwidth: "Unlimited", Storage: "1 TB SSD", CPU: "Xeon 8-Core", RAM: "32 GB", Support: "Dedicated Manager", Uptime: "99.995%", Backups: "Daily + Archive", DDoS: "Advanced" } },
    { name: "Enterprise", price: 12999, specs: { Bandwidth: "Unlimited", Storage: "2 TB SSD", CPU: "Xeon 16-Core", RAM: "64 GB", Support: "Enterprise Team", Uptime: "99.999%", Backups: "Realtime + Archive", DDoS: "Premium" } },
  ],
};

const categories = [
  { id: "shared", label: "Shared" },
  { id: "vps", label: "VPS" },
  { id: "dedicated", label: "Dedicated" },
];

const categoryTitles = {
  shared: "Shared Hosting",
  vps: "VPS Hosting",
  dedicated: "Dedicated Servers",
};

const HostingPlans = () => {
  const [activeCategory, setActiveCategory] = useState("shared");
  const [showCompare, setShowCompare] = useState(false);

  const currentPlans = plans[activeCategory];
  const specKeys = Object.keys(currentPlans[0].specs);

  useEffect(() => {
    if (!showCompare) return;
    const handleKey = (e) => {
      if (e.key === "Escape") setShowCompare(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [showCompare]);

  return (
    <section
      id="hosting-plans"
      className="w-full bg-main text-ink-main py-20 lg:py-32 border-b border-line"
    >
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-[24%_1fr] gap-8 lg:gap-16 mb-14">
          <p className="text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink-muted">
            01 / Managed Hosting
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
                Reliable hosting solutions.
              </h2>
              <p className="text-[1.04rem] lg:text-[1.12rem] text-ink-muted leading-relaxed max-w-[54ch]">
                Choose shared, VPS, or dedicated capacity matched to your traffic and backup needs.
              </p>
            </div>

            <div
              className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-full bg-main-alt border border-line self-start xl:self-end shrink-0"
              role="tablist"
              aria-label="Hosting plan categories"
            >
              {categories.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`relative px-6 py-2.5 rounded-full text-[0.88rem] transition-colors whitespace-nowrap ${
                      isActive
                        ? "text-white dark:text-[#041009] font-semibold"
                        : "text-ink-secondary hover:text-ink-main font-medium"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="hostingTabIndicator"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-[#05070c] dark:bg-loud"
                      />
                    )}
                    <span className="relative z-10">{cat.label}</span>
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
              key={activeCategory}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7 items-stretch"
            >
              {currentPlans.map((plan, idx) => {
                const isPopular = Boolean(plan.popular);
                return (
                  <HydrateCard
                    key={`${activeCategory}-${plan.name}`}
                    variant={isPopular ? "shutter" : "vault"}
                    index={idx}
                    delayStep={0.09}
                    amount={0.08}
                    className="rounded-2xl overflow-hidden"
                  >
                    <article
                      className={`relative h-full overflow-hidden flex flex-col rounded-2xl p-8 sm:p-10 transition-colors ${
                        isPopular
                          ? "bg-[#05070c] text-white border border-[#05070c] dark:border-loud/50 shadow-elev"
                          : "bg-main-alt text-ink-main border border-line hover:border-line-strong"
                      }`}
                    >
                    {isPopular && (
                      <div className="absolute top-0 inset-x-0 h-[3px] bg-loud" />
                    )}

                    <div className="mb-8">
                      <span
                        className={`block text-[0.72rem] font-mono font-semibold tracking-[0.14em] uppercase mb-3 ${
                          isPopular ? "text-loud" : "text-ink-muted"
                        }`}
                      >
                        {isPopular ? "Recommended Tier" : "Hosting Plan"}
                      </span>
                      <h3
                        className={`font-display text-[1.9rem] lg:text-[2.2rem] font-medium tracking-tight mb-5 ${
                          isPopular ? "text-white" : "text-ink-main"
                        }`}
                      >
                        {plan.name}
                      </h3>
                      <div className="flex items-baseline gap-1.5">
                        <span
                          className={`text-xl font-medium ${
                            isPopular ? "text-loud/80" : "text-ink-muted"
                          }`}
                        >
                          ₹
                        </span>
                        <span
                          className={`font-display text-[3.1rem] lg:text-[3.75rem] font-medium leading-none tracking-tight tabular-nums ${
                            isPopular ? "text-loud" : "text-ink-main"
                          }`}
                        >
                          {plan.price.toLocaleString("en-IN")}
                        </span>
                        <span
                          className={`text-[0.9rem] ${
                            isPopular ? "text-white/55" : "text-ink-muted"
                          }`}
                        >
                          /mo
                        </span>
                      </div>
                    </div>

                    <ul
                      className={`flex flex-col divide-y border-t border-b mb-9 flex-1 ${
                        isPopular
                          ? "divide-white/10 border-white/12"
                          : "divide-line border-line"
                      }`}
                    >
                      {Object.entries(plan.specs).map(([k, v]) => (
                        <li
                          key={k}
                          className="flex items-center justify-between gap-4 py-3.5 text-[0.92rem]"
                        >
                          <span
                            className={`inline-flex items-center gap-2.5 ${
                              isPopular ? "text-white/60" : "text-ink-muted"
                            }`}
                          >
                            <FaCheck className="text-[0.65rem] text-loud shrink-0" />
                            <span>{k}</span>
                          </span>
                          <span
                            className={`font-medium text-right ${
                              isPopular ? "text-white" : "text-ink-main"
                            }`}
                          >
                            {v}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={`/contact?service=${encodeURIComponent(plan.name)}`}
                      className={`inline-flex items-center justify-center gap-2.5 w-full py-3.5 px-6 rounded-full text-[0.9rem] font-semibold transition-colors no-underline ${
                        isPopular
                          ? "bg-loud hover:bg-loud-hover text-[#041009]"
                          : "bg-[#05070c] text-white hover:bg-loud hover:text-[#041009] dark:bg-accent dark:border dark:border-line-strong dark:hover:bg-loud dark:hover:border-loud dark:hover:text-[#041009]"
                      }`}
                    >
                      <span>Select {plan.name}</span>
                      <FaArrowRight className="text-[0.72rem]" />
                    </Link>
                    </article>
                  </HydrateCard>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 rounded-2xl bg-main-alt border border-line px-7 py-6 sm:px-9"
        >
          <div>
            <p className="font-display text-[1.1rem] font-medium text-ink-main">
              Compare every {categoryTitles[activeCategory]} specification
            </p>
            <p className="text-[0.92rem] text-ink-muted mt-1">
              Want a side-by-side breakdown of all {activeCategory} specs?
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowCompare(true)}
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-line-strong bg-main text-ink-main text-[0.88rem] font-semibold hover:bg-[#05070c] hover:text-white hover:border-[#05070c] dark:hover:bg-loud dark:hover:text-[#041009] dark:hover:border-loud transition-colors shrink-0"
          >
            <span>Open Comparison Matrix</span>
            <FaArrowRight className="text-[0.7rem]" />
          </button>
        </motion.div>
      </div>

      <AnimatePresence>
        {showCompare && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 sm:p-6"
            onClick={() => setShowCompare(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-[960px] max-h-[90vh] flex flex-col rounded-2xl bg-main border border-line-strong shadow-elev overflow-hidden"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={`${categoryTitles[activeCategory]} Comparison`}
            >
              <div className="flex items-center justify-between px-7 py-6 border-b border-line bg-[#05070c] text-white">
                <div>
                  <p className="text-[0.72rem] font-mono uppercase tracking-[0.14em] text-loud mb-1">
                    Side-by-Side Matrix
                  </p>
                  <h3 className="font-display text-2xl font-medium text-white">
                    {categoryTitles[activeCategory]} Comparison
                  </h3>
                </div>
                <button
                  type="button"
                  className="w-10 h-10 rounded-full flex items-center justify-center border border-white/20 text-white/80 hover:border-loud hover:text-loud transition-colors"
                  onClick={() => setShowCompare(false)}
                  aria-label="Close"
                >
                  <FaTimes />
                </button>
              </div>
              <div className="overflow-auto px-7 py-5">
                <table className="w-full text-left border-collapse text-[0.92rem]">
                  <thead>
                    <tr className="border-b border-line-strong">
                      <th className="py-4 pr-6 font-mono text-xs uppercase tracking-[0.1em] text-ink-muted">
                        Spec
                      </th>
                      {currentPlans.map((p) => (
                        <th
                          key={p.name}
                          className={`py-4 px-5 font-display text-base font-medium whitespace-nowrap ${
                            p.popular ? "text-loud" : "text-ink-main"
                          }`}
                        >
                          {p.name} (₹{p.price.toLocaleString("en-IN")}/mo)
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {specKeys.map((k) => (
                      <tr key={k}>
                        <td className="py-4 pr-6 font-medium text-ink-muted whitespace-nowrap">
                          {k}
                        </td>
                        {currentPlans.map((p) => (
                          <td
                            key={`${p.name}-${k}`}
                            className={`py-4 px-5 whitespace-nowrap ${
                              p.popular
                                ? "font-semibold text-ink-main"
                                : "text-ink-secondary"
                            }`}
                          >
                            {p.specs[k]}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex items-center justify-end gap-3.5 px-7 py-5 border-t border-line bg-main-alt">
                <button
                  type="button"
                  className="px-6 py-2.5 rounded-full text-[0.88rem] font-medium text-ink-secondary hover:text-ink-main bg-main border border-line-strong transition-colors"
                  onClick={() => setShowCompare(false)}
                >
                  Close
                </button>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-loud hover:bg-loud-hover text-[#041009] text-[0.88rem] font-semibold transition-colors no-underline"
                  onClick={() => setShowCompare(false)}
                >
                  <FaCheck className="text-xs" />
                  <span>Request Estimate</span>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default HostingPlans;
