"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlus, FaMinus } from "react-icons/fa";

const faqs = [
  {
    q: "How long does a typical website build take?",
    a: "A structured starter website usually ships in 2-4 weeks. Dynamic web apps, custom CMS portals, or e-commerce builds generally take 6-10 weeks depending on scope and review speed.",
  },
  {
    q: "Do you handle hosting, updates, and maintenance after launch?",
    a: "Yes. We offer optional care retainers covering uptime monitoring, backups, security patches, content edits, and ongoing performance checks.",
  },
  {
    q: "Can you redesign or migrate an existing site without losing SEO?",
    a: "Yes. We audit existing URLs, preserve metadata and redirects, migrate content cleanly, and verify indexing inside Google Search Console.",
  },
  {
    q: "How are payments structured?",
    a: "We break every project into transparent milestones tracked on your proposal link — typically an initial kickoff deposit followed by review-gated stages.",
  },
];

export default function ServicesFaq() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="w-full bg-main text-ink-main py-20 lg:py-32 border-b border-line">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14 grid grid-cols-1 lg:grid-cols-[36%_1fr] gap-12 lg:gap-20 items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink-muted mb-5">
            FAQ
          </p>
          <h2 className="font-display text-[clamp(2.2rem,4.4vw,3.9rem)] font-medium leading-[1.06] tracking-[-0.03em] text-ink-main mb-5">
            Quick answers before kickoff.
          </h2>
          <p className="text-[1.04rem] leading-relaxed text-ink-muted max-w-[40ch] mb-7">
            Straightforward notes on timelines, ownership, SEO migrations, and milestone payments.
          </p>
          <Link
            href="/contact"
            className="text-[0.95rem] font-medium text-ink-main underline underline-offset-4 hover:text-loud"
          >
            Ask us directly →
          </Link>
        </motion.div>

        <div className="border-t border-line">
          {faqs.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className="border-b border-line">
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
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
