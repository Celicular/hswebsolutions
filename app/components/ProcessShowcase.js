"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";

const steps = [
  {
    id: "01",
    label: "First call",
    title: "First call",
    desc: "We align on your business goals, target buyers, required features, and realistic launch window — no jargon or pressure.",
    image: "/images/redesign/process-call.jpg",
  },
  {
    id: "02",
    label: "Scope & design",
    title: "Scope & design",
    desc: "We map every page, lock a clear fixed quote, and share desktop and mobile layout previews for your sign-off.",
    image: "/images/redesign/stock-uiux.jpg",
  },
  {
    id: "03",
    label: "Development",
    title: "Development",
    desc: "We build clean React and Next.js code, backend APIs, forms, and integrations with live staging links along the way.",
    image: "/images/redesign/stock-code.jpg",
  },
  {
    id: "04",
    label: "QA & speed",
    title: "QA & speed",
    desc: "We verify every breakpoint, contact flow, SEO tag, and Core Web Vitals score before moving to production.",
    image: "/images/redesign/stock-analytics.jpg",
  },
  {
    id: "05",
    label: "Launch & care",
    title: "Launch & care",
    desc: "We deploy cleanly with SSL, Search Console, analytics tracking, and ongoing support whenever you need updates.",
    image: "/images/redesign/stock-server.jpg",
  },
];

export default function ProcessShowcase() {
  const [activeId, setActiveId] = useState("01");
  const current = steps.find((s) => s.id === activeId) || steps[0];
  const frameRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });

  const frameScale = useTransform(scrollYProgress, [0, 0.36, 0.85, 1], [0.91, 1, 1, 0.96]);
  const frameRadius = useTransform(scrollYProgress, [0, 0.36], [48, 16]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <section className="w-full bg-main text-ink-main py-24 lg:py-36 border-b border-line overflow-x-clip">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-[24%_1fr] gap-8 lg:gap-16 mb-14">
          <p className="text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink-muted">
            Process
          </p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-[clamp(2.4rem,4.6vw,4.2rem)] font-medium leading-[1.06] tracking-[-0.032em] text-ink-main max-w-[18ch] mb-5">
              Five clear steps from first call to final launch.
            </h2>
            <p className="text-[1.04rem] lg:text-[1.12rem] text-ink-muted leading-relaxed max-w-[54ch]">
              Predictable milestones, shared previews, and honest check-ins at every stage of your build.
            </p>
          </motion.div>
        </div>

        <motion.div
          ref={frameRef}
          style={{ scale: frameScale, borderRadius: frameRadius }}
          className="relative overflow-hidden bg-[#05070c] min-h-[540px] sm:min-h-[640px] lg:min-h-[760px] flex flex-col justify-end border border-line will-change-transform"
        >
          <motion.div
            style={{ y: bgY }}
            className="absolute -inset-y-8 inset-x-0 will-change-transform"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={current.id}
                src={current.image}
                alt={current.title}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className={`h-full w-full object-cover ${
                  current.id === "01" ? "object-top" : "object-center"
                }`}
              />
            </AnimatePresence>
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#05070c]/95 via-[#05070c]/38 to-transparent" />

          <div className="relative z-10 px-8 sm:px-12 lg:px-16 pt-28 pb-12 max-w-[680px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.38 }}
              >
                <span className="font-mono text-[0.88rem] font-semibold text-loud block mb-3">
                  STEP {current.id}
                </span>
                <h3 className="font-display text-[clamp(2.5rem,4.8vw,4.35rem)] font-medium leading-[1.04] text-white mb-4">
                  {current.title}
                </h3>
                <p className="text-[1.05rem] lg:text-[1.15rem] leading-relaxed text-white/85">
                  {current.desc}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="relative z-10 border-t border-white/15 bg-[#05070c]/90 grid grid-cols-2 sm:grid-cols-5">
            {steps.map((step) => {
              const active = step.id === activeId;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveId(step.id)}
                  className={`relative px-6 py-6 text-left transition-colors border-r border-white/10 last:border-r-0 ${
                    active ? "text-white bg-white/[0.04]" : "text-white/55 hover:text-white/90"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="processActiveBar"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute top-0 inset-x-0 h-[3px] bg-loud"
                    />
                  )}
                  <span className="block font-mono text-[0.76rem] text-loud mb-1.5">
                    {step.id}
                  </span>
                  <span className="text-[0.95rem] font-medium block truncate">
                    {step.label}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
