"use client";

import { motion } from "framer-motion";
import { FaFileInvoiceDollar, FaEnvelope, FaCheck, FaArrowRight } from "react-icons/fa";

const invoiceItems = [
  { num: "01", title: "Advance payments", detail: "Issued immediately after kickoff deposit confirmation." },
  { num: "02", title: "Final delivery payments", detail: "Released alongside staging sign-off and launch handover." },
  { num: "03", title: "Full project billing", detail: "Consolidated invoice available for single-payment engagements." },
  { num: "04", title: "Annual hosting & care renewals", detail: "Clear cycle statements ahead of every renewal date." },
];

export default function Invoices() {
  return (
    <section className="w-full bg-main-alt text-ink-main border-b border-line py-20 lg:py-32">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-[24%_1fr] gap-8 lg:gap-16 mb-14">
          <p className="text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink-muted">
            03 / Accounting
          </p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-[clamp(2.4rem,4.6vw,4.2rem)] font-medium leading-[1.06] tracking-[-0.032em] text-ink-main max-w-[19ch] mb-5">
              Official invoices issued for every stage.
            </h2>
            <p className="text-[1.04rem] lg:text-[1.12rem] text-ink-muted leading-relaxed max-w-[56ch]">
              Structured accounting receipts matched to your proposal reference for clean bookkeeping and tax records.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.9fr] gap-6 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="rounded-2xl bg-main border border-line p-8 sm:p-10 lg:p-12 shadow-soft flex flex-col justify-between"
          >
            <div className="flex items-center gap-4 mb-8">
              <span className="w-12 h-12 rounded-xl bg-[#05070c] dark:bg-loud-soft text-loud flex items-center justify-center text-xl shrink-0">
                <FaFileInvoiceDollar />
              </span>
              <p className="font-mono text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                Included Invoice Coverage
              </p>
            </div>

            <ul className="divide-y divide-line border-t border-b border-line">
              {invoiceItems.map((item) => (
                <li
                  key={item.num}
                  className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6"
                >
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-[0.82rem] font-semibold text-loud shrink-0">
                      {item.num}
                    </span>
                    <span className="font-display text-[1.2rem] sm:text-[1.35rem] font-medium text-ink-main">
                      {item.title}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-2.5 text-[0.9rem] text-ink-muted sm:text-right pl-8 sm:pl-0">
                    <span>{item.detail}</span>
                    <FaCheck className="text-[0.7rem] text-loud shrink-0 hidden sm:inline" />
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="rounded-2xl bg-stone-card text-[#090b0f] p-8 sm:p-10 lg:p-12 flex flex-col justify-between min-h-[340px]"
          >
            <div>
              <span className="block font-mono text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-[#090b0f]/65 mb-6">
                Request an Invoice
              </span>
              <h3 className="font-display text-[clamp(1.9rem,3vw,2.6rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#090b0f] mb-5">
                Need a fresh copy or company-addressed PDF invoice?
              </h3>
              <p className="text-[1rem] text-[#090b0f]/75 leading-relaxed max-w-[38ch]">
                Share your proposal ID and billing entity details, and we will send an updated PDF receipt for accounting.
              </p>
            </div>

            <div className="pt-8 mt-8 border-t border-[#090b0f]/15">
              <a
                href="mailto:hsg090907.jsr@gmail.com"
                className="inline-flex items-center justify-center gap-2.5 w-full px-6 py-4 rounded-full bg-[#05070c] text-white hover:bg-loud hover:text-[#041009] text-[0.92rem] font-semibold transition-colors no-underline break-all"
              >
                <FaEnvelope className="text-xs shrink-0" />
                <span>hsg090907.jsr@gmail.com</span>
                <FaArrowRight className="text-[0.7rem] shrink-0" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
