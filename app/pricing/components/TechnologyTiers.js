"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FaReact, FaNodeJs, FaPhp, FaWordpress, FaCheck, FaArrowRight } from "react-icons/fa";
import HydrateCard from "../../components/HydrateCard";
import { SiSvelte, SiNextdotjs, SiPython, SiContentful } from "react-icons/si";
import { IoCodeSlash } from "react-icons/io5";

const categories = [
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "cms", label: "CMS & Headless" },
];

const technologies = {
  frontend: [
    { name: "React", icon: <FaReact />, desc: "Component-driven UI library for interactive products and dashboards.", range: "₹20,000 - ₹50,000", expertise: 90, features: ["Reusable UI architecture", "Rich ecosystem support", "Easy API integration"] },
    { name: "Next.js", icon: <SiNextdotjs />, desc: "Production React framework with SSR, SEO routing, and fast loads.", range: "₹25,000 - ₹70,000", expertise: 92, recommended: true, features: ["Server-side rendering", "Built-in optimization", "API route handlers"] },
    { name: "Svelte", icon: <SiSvelte />, desc: "Compiled frontend framework with lightweight output bundles.", range: "₹20,000 - ₹90,000", expertise: 75, features: ["Zero runtime overhead", "Small bundle footprint", "Clean reactive state"] },
  ],
  backend: [
    { name: "Node.js", icon: <FaNodeJs />, desc: "Fast JavaScript server runtime ideal for real-time apps and APIs.", range: "₹10,000 - ₹40,000", expertise: 95, recommended: true, features: ["Non-blocking I/O", "Shared JS stack", "Strong webhook ecosystem"] },
    { name: "Python", icon: <SiPython />, desc: "Clean backend stack suited for automation, scripts, and data tasks.", range: "₹20,000 - ₹60,000", expertise: 80, features: ["Readable codebase", "AI / ML ecosystem", "Django & Flask ready"] },
    { name: "PHP", icon: <FaPhp />, desc: "Widely hosted server scripting for affordable CMS and business sites.", range: "₹5,000 - ₹20,000", expertise: 85, features: ["Broad host compatibility", "Fast database hooks", "Established tooling"] },
  ],
  cms: [
    { name: "WordPress", icon: <FaWordpress />, desc: "Familiar publishing dashboard with custom theme engineering.", range: "₹5,000 - ₹10,000", expertise: 90, features: ["Easy team editing", "Plugin extensibility", "SEO plugin ready"] },
    { name: "Custom Admin", icon: <IoCodeSlash />, desc: "Purpose-built management panels tailored to your business data.", range: "₹20,000 - ₹50,000", expertise: 95, recommended: true, features: ["Zero bloat", "Exact workflow match", "Full code ownership"] },
    { name: "Headless CMS", icon: <SiContentful />, desc: "API-first content platforms feeding modern Next.js frontends.", range: "₹30,000 - ₹70,000", expertise: 85, features: ["Multi-channel delivery", "Fast static/SSR caching", "Strong security split"] },
  ],
};

const TechnologyTiers = () => {
  const [active, setActive] = useState("frontend");

  return (
    <section className="w-full bg-main-alt text-ink-main py-20 lg:py-32 border-b border-line">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-[24%_1fr] gap-8 lg:gap-16 mb-14">
          <p className="text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink-muted">
            02 / Technology Tiers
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
                Estimate ranges by stack.
              </h2>
              <p className="text-[1.04rem] lg:text-[1.12rem] text-ink-muted leading-relaxed max-w-[56ch]">
                Choose the foundation that fits your performance needs, editing workflow, and budget.
              </p>
            </div>

            <div
              className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-full bg-main border border-line self-start xl:self-end shrink-0"
              role="tablist"
              aria-label="Technology stack categories"
            >
              {categories.map((cat) => {
                const isActive = active === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActive(cat.id)}
                    className={`relative px-5 py-2.5 rounded-full text-[0.88rem] transition-colors whitespace-nowrap ${
                      isActive
                        ? "text-white dark:text-[#041009] font-semibold"
                        : "text-ink-secondary hover:text-ink-main font-medium"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="techTabIndicator"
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
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7 items-stretch"
            >
              {technologies[active].map((tech, idx) => {
                const isFeatured = Boolean(tech.recommended);
                return (
                  <HydrateCard
                    key={`${active}-${tech.name}`}
                    variant={isFeatured ? "shutter" : "flip3d"}
                    index={idx}
                    delayStep={0.09}
                    amount={0.08}
                    className="rounded-2xl overflow-hidden"
                  >
                    <article
                      className={`relative h-full overflow-hidden flex flex-col rounded-2xl p-8 sm:p-10 transition-colors ${
                        isFeatured
                          ? "bg-[#05070c] text-white border border-[#05070c] dark:border-loud/50 shadow-elev"
                          : "bg-main text-ink-main border border-line hover:border-line-strong"
                      }`}
                    >
                    {isFeatured && (
                      <div className="absolute top-0 inset-x-0 h-[3px] bg-loud" />
                    )}

                    <div className="flex items-start justify-between gap-4 mb-6">
                      <span
                        className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0 ${
                          isFeatured
                            ? "bg-white/10 text-loud"
                            : "bg-loud-soft text-loud"
                        }`}
                      >
                        {tech.icon}
                      </span>
                      <span
                        className={`text-[0.7rem] font-mono font-semibold uppercase tracking-[0.14em] pt-1 ${
                          isFeatured ? "text-loud" : "text-ink-muted"
                        }`}
                      >
                        {isFeatured ? "Studio Pick" : "Stack Option"}
                      </span>
                    </div>

                    <h3
                      className={`font-display text-[1.85rem] lg:text-[2.1rem] font-medium tracking-tight mb-3 ${
                        isFeatured ? "text-white" : "text-ink-main"
                      }`}
                    >
                      {tech.name}
                    </h3>
                    <p
                      className={`text-[0.95rem] leading-relaxed mb-7 ${
                        isFeatured ? "text-white/75" : "text-ink-muted"
                      }`}
                    >
                      {tech.desc}
                    </p>

                    <div
                      className={`border-t border-b py-5 mb-7 ${
                        isFeatured ? "border-white/12" : "border-line"
                      }`}
                    >
                      <span
                        className={`block text-[0.68rem] font-mono uppercase tracking-[0.12em] mb-1.5 ${
                          isFeatured ? "text-white/55" : "text-ink-muted"
                        }`}
                      >
                        Est. Range
                      </span>
                      <strong
                        className={`font-display text-[1.5rem] lg:text-[1.75rem] font-medium tabular-nums tracking-tight ${
                          isFeatured ? "text-loud" : "text-ink-main"
                        }`}
                      >
                        {tech.range}
                      </strong>
                    </div>

                    <div className="mb-8">
                      <div className="flex items-center justify-between text-[0.8rem] mb-2.5">
                        <span className={isFeatured ? "text-white/60" : "text-ink-muted"}>
                          Studio Fluency
                        </span>
                        <strong
                          className={`font-mono font-semibold tabular-nums ${
                            isFeatured ? "text-loud" : "text-ink-main"
                          }`}
                        >
                          {tech.expertise}%
                        </strong>
                      </div>
                      <div
                        className={`h-2 w-full rounded-full overflow-hidden ${
                          isFeatured ? "bg-white/12" : "bg-recessed"
                        }`}
                      >
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${tech.expertise}%` }}
                          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.1 + idx * 0.06 }}
                          className="h-full rounded-full bg-loud"
                        />
                      </div>
                    </div>

                    <ul className="flex flex-col gap-3 mb-9 flex-1">
                      {tech.features.map((f) => (
                        <li
                          key={f}
                          className={`flex items-center gap-3 text-[0.92rem] ${
                            isFeatured ? "text-white/85" : "text-ink-secondary"
                          }`}
                        >
                          <FaCheck className="text-[0.7rem] text-loud shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={`/contact?service=${encodeURIComponent(tech.name)}`}
                      className={`inline-flex items-center justify-center gap-2.5 w-full py-3.5 px-6 rounded-full text-[0.9rem] font-semibold transition-colors no-underline ${
                        isFeatured
                          ? "bg-loud hover:bg-loud-hover text-[#041009]"
                          : "bg-[#05070c] text-white hover:bg-loud hover:text-[#041009] dark:bg-accent dark:border dark:border-line-strong dark:hover:bg-loud dark:hover:border-loud dark:hover:text-[#041009]"
                      }`}
                    >
                      <span>Estimate {tech.name}</span>
                      <FaArrowRight className="text-[0.72rem]" />
                    </Link>
                    </article>
                  </HydrateCard>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <div className="mt-12 flex justify-start lg:justify-end">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full border border-line-strong bg-main text-ink-main text-[0.92rem] font-semibold hover:bg-[#05070c] hover:text-white hover:border-[#05070c] dark:hover:bg-loud dark:hover:text-[#041009] dark:hover:border-loud transition-colors no-underline"
          >
            <span>Get a Stack Recommendation</span>
            <FaArrowRight className="text-[0.72rem]" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TechnologyTiers;
