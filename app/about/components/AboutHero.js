"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

const heroStats = [
  { value: "2020", label: "Founded" },
  { value: "Jamshedpur", label: "HQ · Adityapur" },
  { value: "85+", label: "Clients" },
  { value: "95+", label: "Projects", accent: true },
];

const AboutHero = () => {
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
      <div className="relative min-h-[58vh] lg:min-h-[68vh] pt-32 pb-16 flex flex-col justify-end overflow-hidden">
        <motion.div
          style={{ y: imgY, scale: imgScale }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src="/images/redesign/about-team.jpg"
            alt="HS Web Solutions team collaborating in studio"
            className="h-full w-full object-cover object-[72%_28%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#05070c] via-[#05070c]/85 to-[#05070c]/20" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#05070c] to-transparent" />
        </motion.div>

        <motion.div
          style={{ y: textY }}
          className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-14 pt-12 will-change-transform"
        >
          <div className="max-w-[780px]">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-[0.8rem] font-medium uppercase tracking-[0.16em] text-loud mb-5"
            >
              About HS Web Solutions · Est. 2020
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="font-display text-[clamp(2.8rem,5.4vw,5rem)] font-medium leading-[1.04] tracking-[-0.035em] text-white mb-6"
            >
              We engineer dependable web systems for ambitious businesses.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="text-[1.04rem] sm:text-[1.12rem] leading-relaxed text-white/80 max-w-[56ch] mb-9"
            >
              Based in Jamshedpur, India, we pair practical engineering with focused interface design so local and national brands can compete confidently online.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3.5"
            >
              <Link
                href="/services"
                className="inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-[0.94rem] font-semibold text-[#05070c] transition-colors hover:bg-loud hover:text-[#041009] no-underline"
              >
                <span>Explore services</span>
                <FaArrowRight className="text-[0.74rem]" />
              </Link>
              <a
                href="#timeline-section"
                className="inline-flex items-center justify-center rounded-full border border-white/30 bg-[#05070c]/55 px-7 py-3.5 text-[0.94rem] font-medium text-white transition-colors hover:border-loud hover:text-loud no-underline"
              >
                Our journey
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <div className="border-t border-white/12 bg-[#05070c]">
        <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14 py-8 lg:py-10 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0">
          {heroStats.map((stat, idx) => (
            <div
              key={stat.label}
              className={idx > 0 ? "lg:border-l lg:border-white/12 lg:pl-10" : ""}
            >
              <p
                className={`font-display text-[clamp(1.9rem,3.4vw,3.35rem)] font-medium leading-none tabular-nums ${
                  stat.accent ? "text-loud" : "text-white"
                }`}
              >
                {stat.value}
              </p>
              <p className="text-[0.74rem] uppercase tracking-[0.1em] text-white/55 mt-2">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
