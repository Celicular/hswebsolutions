"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

const cases = [
  {
    client: "B.C. Sen Jewellers · Kolkata",
    tag: "E-Commerce",
    headline: "Elevated digital discovery for a heritage jewellery house with fast catalog browsing.",
    summary: "Structured product galleries, clean mobile typography, and instant inquiry routing designed for high-trust buyers.",
    image: "/images/redesign/stock-jewellery.jpg",
    metric: "+42% mobile inquiries",
  },
  {
    client: "Online Medical Store · Bhopal",
    tag: "Web App",
    headline: "Built a fast, dependable ordering platform serving customers across the region.",
    summary: "Streamlined search, clear category pages, and reliable checkout architecture tuned for low-bandwidth mobile connections.",
    image: "/images/redesign/stock-medical.jpg",
    metric: "1.2s mobile load",
  },
  {
    client: "Pizzawale · West Bengal",
    tag: "Brand & Menu",
    headline: "Delivered a sharp digital menu and local SEO presence on a sensible budget.",
    summary: "Easy mobile ordering navigation, clear store timings, and quick post-launch menu updates for a growing food brand.",
    image: "/images/redesign/stock-pizza.jpg",
    metric: "3x local reach",
  },
  {
    client: "A.I.D.M · Kolkata",
    tag: "Institute Portal",
    headline: "Redesigned admissions workflows to turn prospective student visits into inquiries.",
    summary: "Accessible course overview pages, structured curriculum layouts, and verified contact capture integrated with email alerts.",
    image: "/images/redesign/stock-dev-laptop.jpg",
    metric: "99% uptime SLA",
  },
];

function CaseRow({ item, idx }) {
  const rowRef = useRef(null);
  const imageFirst = idx % 2 === 1;

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });

  const cardScale = useTransform(scrollYProgress, [0, 0.35, 0.85, 1], [0.95, 1, 1, 0.98]);
  const cardRadius = useTransform(scrollYProgress, [0, 0.32], [36, 16]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
  const textX = useTransform(scrollYProgress, [0, 0.38], [imageFirst ? 28 : -28, 0]);
  const mediaClip = useTransform(
    scrollYProgress,
    [0, 0.35],
    ["inset(8% 6% 8% 6% round 24px)", "inset(0% 0% 0% 0% round 0px)"]
  );

  return (
    <motion.article
      ref={rowRef}
      style={{ scale: cardScale, borderRadius: cardRadius }}
      className="grid grid-cols-1 lg:grid-cols-2 overflow-hidden border border-line bg-main shadow-soft will-change-transform"
    >
      <motion.div
        style={{ x: textX }}
        className={`p-8 sm:p-12 lg:p-16 flex flex-col justify-between gap-12 min-h-[400px] lg:min-h-[560px] will-change-transform ${
          imageFirst ? "lg:order-2" : "lg:order-1"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="text-[0.82rem] font-medium uppercase tracking-[0.1em] text-ink-muted">
            {item.client}
          </span>
          <span className="rounded-md bg-stone-card px-3.5 py-1.5 text-[0.76rem] font-semibold uppercase tracking-[0.08em] text-[#090b0f]">
            {item.tag}
          </span>
        </div>

        <div>
          <h3 className="font-display text-[1.8rem] sm:text-[2.25rem] lg:text-[2.65rem] font-medium leading-[1.12] tracking-[-0.025em] text-ink-main mb-5">
            {item.headline}
          </h3>
          <p className="text-[1rem] lg:text-[1.08rem] leading-relaxed text-ink-muted max-w-[50ch]">
            {item.summary}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-line">
          <span className="font-mono text-[0.95rem] font-semibold text-ink-main">
            {item.metric}
          </span>
          <Link
            href={`/contact?service=${encodeURIComponent(item.tag)}`}
            className="inline-flex items-center gap-2.5 rounded-full bg-[#05070c] px-6 py-3 text-[0.86rem] font-semibold text-white hover:bg-loud hover:text-[#041009] transition-colors no-underline"
          >
            <span>Build similar</span>
            <FaArrowRight className="text-[0.7rem]" />
          </Link>
        </div>
      </motion.div>

      <motion.div
        style={{ clipPath: mediaClip }}
        className={`relative min-h-[360px] lg:min-h-[560px] bg-[#05070c] overflow-hidden group will-change-transform ${
          imageFirst ? "lg:order-1" : "lg:order-2"
        }`}
      >
        <motion.img
          style={{ y: imgY, scale: 1.15 }}
          src={item.image}
          alt={item.client}
          className="h-full w-full object-cover will-change-transform"
        />
      </motion.div>
    </motion.article>
  );
}

export default function CaseStudies() {
  return (
    <section className="w-full bg-main-alt text-ink-main py-24 lg:py-36 border-b border-line overflow-x-clip">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-[24%_1fr] gap-8 lg:gap-16 mb-16">
          <p className="text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink-muted">
            Selected Work
          </p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-[clamp(2.4rem,4.6vw,4.2rem)] font-medium leading-[1.06] tracking-[-0.032em] text-ink-main max-w-[18ch] mb-5">
              Real projects. Real results for our clients.
            </h2>
            <p className="text-[1.04rem] lg:text-[1.12rem] text-ink-muted leading-relaxed max-w-[56ch]">
              A look at the businesses we have helped ship cleaner sites, faster online stores, and stronger lead funnels.
            </p>
          </motion.div>
        </div>

        <div className="flex flex-col gap-8 lg:gap-10">
          {cases.map((item, idx) => (
            <CaseRow key={item.client} item={item} idx={idx} />
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-main px-8 py-3.5 text-[0.92rem] font-semibold text-ink-main hover:bg-[#05070c] hover:text-white hover:border-[#05070c] transition-colors no-underline"
          >
            <span>Explore all capabilities</span>
            <FaArrowRight className="text-[0.72rem]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
