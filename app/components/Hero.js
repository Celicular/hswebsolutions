"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { FaCheck } from "react-icons/fa";

const highlights = [
  "Custom Next.js & full-stack builds",
  "Transparent milestone pricing",
  "Engineered for speed & conversions",
];

const logos = [
  "/clients/logos/1.jpeg",
  "/clients/logos/2.png",
  "/clients/logos/3.png",
  "/clients/logos/4.jpeg",
];

const Hero = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.09]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.15]);
  const frameRadius = useTransform(scrollYProgress, [0, 0.85], [0, 32]);

  return (
    <section ref={sectionRef} className="relative bg-[#05070c] text-white overflow-x-clip">
      <motion.div
        style={{ borderBottomLeftRadius: frameRadius, borderBottomRightRadius: frameRadius }}
        className="relative min-h-[86vh] lg:min-h-[92vh] flex flex-col justify-between overflow-hidden"
      >
        <motion.div
          style={{ y: imgY, scale: imgScale }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src="/images/redesign/hero-founder.jpg"
            alt="HS Web Solutions founder in studio"
            className="h-full w-full object-cover object-[78%_15%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#05070c]/80 via-[#05070c]/28 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#05070c] to-transparent" />
        </motion.div>

        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-14 pt-36 sm:pt-44 lg:pt-52 pb-20 will-change-transform"
        >
          <div className="max-w-[760px]">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="text-[0.8rem] font-medium uppercase tracking-[0.16em] text-loud mb-5"
            >
              Web Design &amp; Engineering Studio
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="font-display text-[clamp(3rem,6.1vw,5.6rem)] font-medium leading-[1.03] tracking-[-0.035em] text-white mb-9"
            >
              Trusted web engineering when it matters most.
            </motion.h1>

            <motion.ul
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="space-y-3 mb-10"
            >
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-3 text-[1rem] sm:text-[1.06rem] text-white/85">
                  <FaCheck className="text-loud text-[0.78rem] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </motion.ul>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.26 }}
              className="flex flex-wrap items-center gap-3.5"
            >
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 text-[0.94rem] font-semibold text-[#05070c] transition-colors hover:bg-loud hover:text-[#041009] no-underline"
              >
                Free consultation
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded-full border border-white/30 bg-[#05070c]/55 px-7 py-3.5 text-[0.94rem] font-medium text-white transition-colors hover:border-loud hover:text-loud no-underline"
              >
                Our services
              </Link>
            </motion.div>
          </div>
        </motion.div>

        <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-14 pb-6 flex items-center justify-between text-[0.78rem] text-white/60">
          <span>Jamshedpur · Serving clients across India</span>
          <a href="#about-studio" className="text-white/75 hover:text-white no-underline">
            Scroll to explore ↓
          </a>
        </div>
      </motion.div>

      <div className="border-t border-white/12 bg-[#05070c]">
        <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14 py-8 lg:py-10 grid grid-cols-2 lg:grid-cols-[1.4fr_repeat(3,1fr)] items-center gap-8">
          <div className="col-span-2 lg:col-span-1 flex items-center gap-4">
            <div className="flex -space-x-2.5">
              {logos.map((src, i) => (
                <span
                  key={src}
                  className="h-11 w-11 rounded-full border-2 border-[#05070c] bg-white overflow-hidden inline-flex items-center justify-center"
                >
                  <img src={src} alt={`Client ${i + 1}`} className="h-full w-full object-cover" />
                </span>
              ))}
            </div>
            <div>
              <p className="text-[1.15rem] font-semibold text-white leading-tight">4.9 / 5</p>
              <p className="text-[0.72rem] uppercase tracking-[0.1em] text-white/55 mt-0.5">
                Rated by 85+ clients
              </p>
            </div>
          </div>

          <div className="lg:border-l lg:border-white/12 lg:pl-10">
            <p className="font-display text-[2.4rem] sm:text-[3rem] lg:text-[3.4rem] font-medium leading-none text-white tabular-nums">
              95+
            </p>
            <p className="text-[0.74rem] uppercase tracking-[0.1em] text-white/55 mt-2">
              Projects shipped
            </p>
          </div>
          <div className="lg:border-l lg:border-white/12 lg:pl-10">
            <p className="font-display text-[2.4rem] sm:text-[3rem] lg:text-[3.4rem] font-medium leading-none text-white tabular-nums">
              12,000+
            </p>
            <p className="text-[0.74rem] uppercase tracking-[0.1em] text-white/55 mt-2">
              Hours engineered
            </p>
          </div>
          <div className="lg:border-l lg:border-white/12 lg:pl-10">
            <p className="font-display text-[2.4rem] sm:text-[3rem] lg:text-[3.4rem] font-medium leading-none text-loud tabular-nums">
              99%
            </p>
            <p className="text-[0.74rem] uppercase tracking-[0.1em] text-white/55 mt-2">
              Client retention
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
