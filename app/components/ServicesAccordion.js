"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

const services = [
  {
    id: "01",
    title: "Web Development",
    summary: "Fast, responsive Next.js and React websites tailored around clarity, SEO indexing, and mobile inquiries.",
    image: "/images/redesign/stock-workspace.jpg",
    href: "/services",
  },
  {
    id: "02",
    title: "E-Commerce",
    summary: "Conversion-ready storefronts with clean catalogs, UPI and Razorpay checkout, and smooth inventory admin.",
    image: "/images/redesign/stock-ecommerce.jpg",
    href: "/services",
  },
  {
    id: "03",
    title: "UI / UX Design",
    summary: "Structured page hierarchy, readable typography, and intuitive user journeys before a single build sprint starts.",
    image: "/images/redesign/stock-uiux.jpg",
    href: "/services",
  },
  {
    id: "04",
    title: "Backend & APIs",
    summary: "Reliable Node.js APIs, SQL databases, automated workflows, and milestone proposal or billing portals.",
    image: "/images/redesign/stock-server.jpg",
    href: "/services",
  },
  {
    id: "05",
    title: "Google Ads & SEO",
    summary: "High-intent search campaigns paired with dedicated landing pages and verifiable GA4 conversion tracking.",
    image: "/images/redesign/stock-analytics.jpg",
    href: "/services",
  },
];

export default function ServicesAccordion() {
  const [activeId, setActiveId] = useState("01");
  const deckRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: deckRef,
    offset: ["start end", "center center"],
  });

  const deckScale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const deckY = useTransform(scrollYProgress, [0, 1], [46, 0]);
  const deckRadius = useTransform(scrollYProgress, [0, 1], [40, 16]);

  return (
    <section className="w-full bg-main text-ink-main py-24 lg:py-36 border-b border-line overflow-x-clip">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-[24%_1fr] gap-8 lg:gap-16 mb-14">
          <p className="text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink-muted">
            Services
          </p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-[clamp(2.4rem,4.6vw,4.2rem)] font-medium leading-[1.06] tracking-[-0.032em] text-ink-main max-w-[19ch] mb-5">
              Trusted <span className="text-loud">web services</span> across five key areas.
            </h2>
            <p className="text-[1.04rem] lg:text-[1.12rem] text-ink-muted leading-relaxed max-w-[58ch]">
              From clean brochure builds to full-stack web apps and paid acquisition funnels, every capability runs under one roof.
            </p>
          </motion.div>
        </div>

        <motion.div
          ref={deckRef}
          style={{ scale: deckScale, y: deckY, borderRadius: deckRadius }}
          className="flex flex-col lg:flex-row gap-2.5 lg:h-[640px] w-full overflow-hidden will-change-transform"
        >
          {services.map((srv, idx) => {
            const active = srv.id === activeId;
            return (
              <motion.div
                layout
                key={srv.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                onClick={() => setActiveId(srv.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveId(srv.id);
                  }
                }}
                aria-expanded={active}
                transition={{
                  layout: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 0.45, delay: idx * 0.06 },
                  y: { duration: 0.5, delay: idx * 0.06 },
                }}
                className={`relative overflow-hidden rounded-2xl bg-[#05070c] text-white cursor-pointer border border-white/10 ${
                  active
                    ? "lg:flex-[5] min-h-[420px] lg:min-h-0 lg:h-full"
                    : "lg:flex-[0.95] min-h-[80px] lg:min-h-0 lg:h-full hover:border-loud/60"
                }`}
              >
                <AnimatePresence mode="wait">
                  {active ? (
                    <motion.div
                      key="expanded"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="relative h-full w-full"
                    >
                      <img
                        src={srv.image}
                        alt={srv.title}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#05070c]/95 via-[#05070c]/40 to-[#05070c]/15" />
                      <div className="relative z-10 h-full flex flex-col justify-between p-8 sm:p-10 lg:p-12">
                        <span className="font-mono text-[0.9rem] text-loud font-semibold">
                          {srv.id}
                        </span>
                        <motion.div
                          initial={{ opacity: 0, y: 18 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, delay: 0.1 }}
                          className="max-w-[540px]"
                        >
                          <h3 className="font-display text-[2rem] sm:text-[2.6rem] lg:text-[3.1rem] font-medium leading-[1.08] text-white mb-4">
                            {srv.title}
                          </h3>
                          <p className="text-[1rem] lg:text-[1.08rem] leading-relaxed text-white/85 mb-7">
                            {srv.summary}
                          </p>
                          <Link
                            href={srv.href}
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3 text-[0.88rem] font-semibold text-[#05070c] hover:bg-loud hover:text-[#041009] transition-colors no-underline"
                          >
                            <span>Learn more</span>
                            <FaArrowRight className="text-[0.72rem]" />
                          </Link>
                        </motion.div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="collapsed"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="h-full w-full flex lg:flex-col items-center justify-between px-7 py-5 lg:py-10"
                    >
                      <span className="font-mono text-[0.85rem] text-loud/85">{srv.id}</span>
                      <span className="font-display text-[1.15rem] lg:text-[1.3rem] font-medium text-white/90 whitespace-nowrap lg:[writing-mode:vertical-rl] lg:rotate-180 tracking-tight">
                        {srv.title}
                      </span>
                      <span className="text-[0.75rem] uppercase tracking-[0.12em] text-white/45 hidden lg:block">
                        Explore
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
