"use client";

import { motion } from "framer-motion";
import HydrateCard from "../../components/HydrateCard";

const terms = [
  { num: "01", label: "Kickoff", text: "50% advance to kick off planning and development" },
  { num: "02", label: "Launch", text: "50% upon review approval and final delivery" },
  { num: "03", label: "Renewals", text: "Managed hosting and care plans are billed on their selected cycle" },
  { num: "04", label: "Policy", text: "Milestone payments are non-refundable once project work initiates" },
];

export default function PaymentTerms() {
  return (
    <section className="w-full bg-main text-ink-main border-b border-line py-20 lg:py-32">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-[24%_1fr] gap-8 lg:gap-16 mb-14">
          <p className="text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink-muted">
            04 / Standard Terms
          </p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-[clamp(2.4rem,4.6vw,4.2rem)] font-medium leading-[1.06] tracking-[-0.032em] text-ink-main max-w-[18ch] mb-5">
              Clear milestone policies.
            </h2>
            <p className="text-[1.04rem] lg:text-[1.12rem] text-ink-muted leading-relaxed max-w-[56ch]">
              Simple billing terms agreed upfront so both teams stay aligned from kickoff call to live deployment.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {terms.map((t, idx) => (
            <HydrateCard
              key={t.num}
              variant={idx % 2 === 0 ? "shutter" : "origami"}
              index={idx}
              delayStep={0.09}
              className="rounded-2xl overflow-hidden"
            >
              <article className="h-full rounded-2xl bg-main-alt border border-line p-8 lg:p-9 flex flex-col justify-between min-h-[260px]">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-display text-[3.4rem] lg:text-[4rem] font-medium leading-none tracking-tight text-ink-main tabular-nums">
                    {t.num}
                  </span>
                  <span className="font-mono text-[0.74rem] font-semibold uppercase tracking-[0.12em] text-loud pt-2">
                    {t.label}
                  </span>
                </div>

                <p className="text-[1rem] text-ink-secondary leading-relaxed pt-8 border-t border-line mt-8">
                  {t.text}
                </p>
              </article>
            </HydrateCard>
          ))}
        </div>
      </div>
    </section>
  );
}
