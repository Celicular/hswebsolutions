"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { FaPlus, FaMinus } from "react-icons/fa";

const faqs = [
  {
    q: "How much does a website cost?",
    a: "Starter business websites begin at ₹25,000, dynamic Next.js web apps and e-commerce builds begin at ₹45,000, and custom portals are quoted by milestone scope.",
  },
  {
    q: "How long does it take to launch?",
    a: "Focused marketing sites typically launch in 2 to 4 weeks. Larger stores, custom dashboards, or API integrations usually take 6 to 10 weeks.",
  },
  {
    q: "Do you provide hosting and maintenance after launch?",
    a: "Yes. We offer shared, VPS, and cloud hosting alongside monthly or yearly care plans covering backups, updates, edits, and uptime monitoring.",
  },
  {
    q: "Can I track my project and payments online?",
    a: "Yes. Every client receives a proposal ID (for example PROP0001) on our Billings page to view milestones, payment status, and official invoices.",
  },
  {
    q: "Will my site work smoothly on mobile and rank on Google?",
    a: "Yes. We build mobile-first layouts with server-side rendering, fast image optimization, clean semantic headings, and metadata ready for indexing.",
  },
  {
    q: "Can you redesign an existing website without losing content?",
    a: "Absolutely. We audit existing pages and redirects, migrate your content cleanly, and preserve SEO equity through launch.",
  },
];

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState(0);
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  const lineScaleX = useTransform(scrollYProgress, [0.1, 0.9], [0, 1]);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-main-alt text-ink-main py-24 lg:py-36 border-b border-line"
    >
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14 grid grid-cols-1 lg:grid-cols-[36%_1fr] gap-12 lg:gap-20 items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="lg:sticky lg:top-28"
        >
          <p className="text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink-muted mb-5">
            FAQ
          </p>
          <h2 className="font-display text-[clamp(2.3rem,4.2vw,3.75rem)] font-medium leading-[1.06] tracking-[-0.032em] text-ink-main mb-5">
            Answers to your key questions.
          </h2>
          <p className="text-[1.04rem] leading-relaxed text-ink-muted max-w-[40ch] mb-7">
            Clear details on pricing, timelines, ownership, and support before we kick off your build.
          </p>
          <Link
            href="/contact"
            className="text-[0.95rem] font-medium text-ink-main underline underline-offset-4 hover:text-loud"
          >
            Ask us directly →
          </Link>
        </motion.div>

        <div>
          <motion.div
            style={{ scaleX: lineScaleX }}
            className="h-px w-full bg-line origin-left"
          />
          {faqs.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <motion.div
                key={item.q}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="border-b border-line"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="w-full py-7 flex items-center justify-between gap-6 text-left"
                >
                  <span className="font-display text-[1.15rem] sm:text-[1.35rem] font-medium text-ink-main">
                    {item.q}
                  </span>
                  <span className={`text-sm shrink-0 ${isOpen ? "text-loud" : "text-ink-muted"}`}>
                    {isOpen ? <FaMinus /> : <FaPlus />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-7 pr-10 text-[1rem] leading-relaxed text-ink-muted max-w-[66ch]">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
