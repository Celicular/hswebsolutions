"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence, useInView, useScroll, useTransform } from "framer-motion";
import { FaPlus, FaMinus } from "react-icons/fa";

const items = [
  {
    id: "01",
    title: "Production-grade Next.js & SSR architecture",
    detail: "Every public page renders clean HTML on the server so search engines index your content properly and mobile visitors see pages immediately.",
    year: "2026",
  },
  {
    id: "02",
    title: "Core Web Vitals & image optimization baseline",
    detail: "Modern responsive images, trimmed bundles, and clean layout stability prevent slow loads and drop-offs on mobile networks.",
    year: "2025",
  },
  {
    id: "03",
    title: "Milestone billing & live proposal tracking",
    detail: "Clients get a dedicated proposal ID to inspect scope, deliverables, payment status, and downloadable PDF invoices anytime.",
    year: "2024",
  },
  {
    id: "04",
    title: "Verified payment & security integrations",
    detail: "Razorpay signature verification, SSL enforcement, strict headers, and validated contact forms built in by default.",
    year: "2024",
  },
  {
    id: "05",
    title: "Responsive post-launch maintenance SLA",
    detail: "Scheduled backups, updates, content edits, and performance monitoring keep your site reliable long after launch day.",
    year: "2023",
  },
];

function StandardRow({ item, idx, isOpen, onToggle }) {
  const rowRef = useRef(null);
  const inView = useInView(rowRef, { once: true, amount: 0.12 });

  return (
    <div ref={rowRef} style={{ perspective: 1000 }}>
      <motion.div
        initial={{
          opacity: 0,
          x: 40,
          rotateX: 24,
          scale: 0.94,
          clipPath: "inset(0% 100% 0% 0% round 16px)",
        }}
        animate={
          inView
            ? {
                opacity: 1,
                x: 0,
                rotateX: 0,
                scale: 1,
                clipPath: "inset(0% 0% 0% 0% round 16px)",
              }
            : {
                opacity: 0,
                x: 40,
                rotateX: 24,
                scale: 0.94,
                clipPath: "inset(0% 100% 0% 0% round 16px)",
              }
        }
        transition={{ duration: 0.62, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
        className={`relative border-b border-line transition-colors duration-250 will-change-transform ${
          isOpen ? "bg-[#05070c] text-white rounded-2xl my-2 px-7 sm:px-9 border-transparent" : "px-3"
        }`}
      >
        <button
          type="button"
          onClick={onToggle}
          className="w-full py-7 flex items-center justify-between gap-6 text-left"
        >
          <div className="flex items-center gap-6 min-w-0">
            <span
              className={`font-mono text-[0.85rem] shrink-0 font-semibold ${
                isOpen ? "text-loud" : "text-ink-muted"
              }`}
            >
              {item.id}
            </span>
            <span
              className={`font-display text-[1.2rem] sm:text-[1.45rem] font-medium ${
                isOpen ? "text-white" : "text-ink-main"
              }`}
            >
              {item.title}
            </span>
          </div>
          <div className="flex items-center gap-6 shrink-0">
            <span
              className={`font-mono text-[0.82rem] hidden sm:inline ${
                isOpen ? "text-white/60" : "text-ink-muted"
              }`}
            >
              {item.year}
            </span>
            <span className={isOpen ? "text-loud text-sm" : "text-ink-muted text-sm"}>
              {isOpen ? <FaMinus /> : <FaPlus />}
            </span>
          </div>
        </button>
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <p className="pb-8 pl-11 pr-6 text-[1rem] leading-relaxed text-white/78 max-w-[64ch]">
                {item.detail}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
        <motion.span
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 1 }}
          animate={inView ? { scaleX: [0, 1, 1], opacity: [1, 1, 0] } : { scaleX: 0, opacity: 0 }}
          transition={{ duration: 0.78, delay: idx * 0.08 + 0.14, times: [0, 0.55, 1], ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-loud origin-left"
        />
      </motion.div>
    </div>
  );
}

export default function StandardsAccordion() {
  const [openId, setOpenId] = useState("01");
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"],
  });

  const thumbClip = useTransform(
    scrollYProgress,
    [0, 1],
    ["inset(14% 14% 14% 14% round 40px)", "inset(0% 0% 0% 0% round 16px)"]
  );
  const thumbScale = useTransform(scrollYProgress, [0, 1], [1.18, 1]);
  const railScaleX = useTransform(scrollYProgress, [0.1, 0.9], [0, 1]);

  return (
    <section
      ref={containerRef}
      className="w-full bg-main-alt text-ink-main py-24 lg:py-36 border-b border-line overflow-x-clip"
    >
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-[24%_1fr] gap-8 lg:gap-16 mb-14">
          <p className="text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink-muted">
            Standards
          </p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-[clamp(2.4rem,4.6vw,4.2rem)] font-medium leading-[1.06] tracking-[-0.032em] text-ink-main max-w-[18ch] mb-5">
              Standards that reflect our work.
            </h2>
            <p className="text-[1.04rem] lg:text-[1.12rem] text-ink-muted leading-relaxed max-w-[54ch]">
              Operational habits and technical benchmarks baked into every engagement we ship.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[24%_1fr] gap-10 lg:gap-16 items-start">
          <motion.div
            style={{ clipPath: thumbClip }}
            className="overflow-hidden aspect-square w-full max-w-[340px] bg-[#05070c] border border-line lg:sticky lg:top-28 will-change-transform"
          >
            <motion.img
              style={{ scale: thumbScale }}
              src="/images/redesign/awards-detail.jpg"
              alt="Engineering craft and precision"
              className="h-full w-full object-cover will-change-transform"
            />
          </motion.div>

          <div className="flex flex-col">
            <motion.div
              style={{ scaleX: railScaleX }}
              className="h-px w-full bg-line origin-left"
            />
            {items.map((item, idx) => (
              <StandardRow
                key={item.id}
                item={item}
                idx={idx}
                isOpen={item.id === openId}
                onToggle={() => setOpenId(item.id === openId ? "" : item.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
