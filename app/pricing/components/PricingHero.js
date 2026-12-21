"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

const startingRanges = [
  { value: "₹25,000+", label: "Starter", accent: false },
  { value: "₹45,000+", label: "Dynamic", accent: false },
  { value: "₹299/mo+", label: "Hosting", accent: false },
  { value: "Milestone Quotes", label: "Custom Integrations", accent: true },
];

const PricingHero = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  return (
    <section ref={sectionRef} className="relative bg-[#05070c] text-white overflow-hidden">
      <div className="relative min-h-[58vh] lg:min-h-[66vh] pt-32 pb-16 flex flex-col justify-between overflow-hidden">
        <motion.div
          style={{ y: imgY, scale: imgScale }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src="/images/redesign/stock-server.jpg"
            alt="Managed server infrastructure at HS Web Solutions"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#05070c] via-[#05070c]/86 to-[#05070c]/26" />
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#05070c]/80 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#05070c] to-transparent" />
        </motion.div>

        <motion.div
          style={{ y: textY }}
          className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-14 my-auto pt-10 pb-10 will-change-transform"
        >
          <div className="max-w-[820px]">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="text-[0.8rem] font-medium uppercase tracking-[0.16em] text-loud mb-5"
            >
              Pricing &amp; Packages
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="font-display text-[clamp(2.8rem,5.4vw,5rem)] font-medium leading-[1.03] tracking-[-0.035em] text-white mb-6"
            >
              Clear pricing for every build stage.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="text-[1.04rem] lg:text-[1.15rem] text-white/80 leading-relaxed max-w-[54ch] mb-9"
            >
              Compare hosting tiers, frontend and backend stack ranges, integrations, and care plans — with zero surprise line items.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3.5"
            >
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-[0.94rem] font-semibold text-[#05070c] transition-colors hover:bg-loud hover:text-[#041009] no-underline"
              >
                <span>Get Custom Estimate</span>
                <FaArrowRight className="text-[0.74rem]" />
              </Link>
              <a
                href="#hosting-plans"
                className="inline-flex items-center justify-center rounded-full border border-white/30 bg-[#05070c]/55 px-7 py-3.5 text-[0.94rem] font-medium text-white transition-colors hover:border-loud hover:text-loud no-underline"
              >
                Compare Hosting
              </a>
            </motion.div>
          </div>
        </motion.div>

        <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-14 flex items-center justify-between text-[0.78rem] text-white/60">
          <span>Transparent INR pricing · Zero hidden fees</span>
          <a href="#hosting-plans" className="text-white/75 hover:text-white no-underline">
            Scroll to compare ↓
          </a>
        </div>
      </div>

      <div className="border-t border-white/12 bg-[#05070c]">
        <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14 py-8 lg:py-10 grid grid-cols-2 lg:grid-cols-4 items-center gap-8">
          {startingRanges.map((item, idx) => (
            <div
              key={item.label}
              className={idx > 0 ? "lg:border-l lg:border-white/12 lg:pl-10" : ""}
            >
              <p
                className={`font-display font-medium leading-none tabular-nums ${
                  item.accent
                    ? "text-[1.75rem] sm:text-[2.15rem] lg:text-[2.5rem] text-loud"
                    : "text-[2.1rem] sm:text-[2.7rem] lg:text-[3.1rem] text-white"
                }`}
              >
                {item.value}
              </p>
              <p className="text-[0.74rem] uppercase tracking-[0.1em] text-white/55 mt-2">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingHero;
