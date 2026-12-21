"use client";

import { motion } from "framer-motion";
import { FaLock, FaShieldAlt, FaCreditCard } from "react-icons/fa";
import HydrateCard from "../../components/HydrateCard";

const methods = [
  {
    num: "01",
    icon: FaLock,
    title: "Encrypted Checkout",
    desc: "All Razorpay transactions run over TLS with server-side signature verification.",
  },
  {
    num: "02",
    icon: FaShieldAlt,
    title: "Verified Bank Wires",
    desc: "Direct transfers settle straight into the listed account with matching invoice references.",
  },
  {
    num: "03",
    icon: FaCreditCard,
    title: "Receipt Confirmation",
    desc: "Every completed milestone receives an updated proposal status and official invoice.",
  },
];

export default function SecurityInfo() {
  return (
    <section className="w-full bg-main-alt text-ink-main border-b border-line py-20 lg:py-32">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-[24%_1fr] gap-8 lg:gap-16 mb-14">
          <p className="text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink-muted">
            05 / Verification
          </p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-[clamp(2.4rem,4.6vw,4.2rem)] font-medium leading-[1.06] tracking-[-0.032em] text-ink-main max-w-[18ch] mb-5">
              Payment security &amp; compliance.
            </h2>
            <p className="text-[1.04rem] lg:text-[1.12rem] text-ink-muted leading-relaxed max-w-[56ch]">
              Every transaction is validated server-side and paired with matching documentation inside your proposal record.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {methods.map((m, idx) => {
            const Icon = m.icon;
            return (
              <HydrateCard
                key={m.title}
                variant={idx === 1 ? "shutter" : "vault"}
                index={idx}
                delayStep={0.1}
                className="rounded-2xl overflow-hidden"
              >
                <article className="h-full rounded-2xl bg-main border border-line p-8 lg:p-10 shadow-soft flex flex-col justify-between min-h-[260px]">
                  <div className="flex items-center justify-between mb-10">
                    <span className="w-12 h-12 rounded-xl bg-[#05070c] dark:bg-loud-soft text-loud flex items-center justify-center text-lg">
                      <Icon />
                    </span>
                    <span className="font-mono text-[0.82rem] font-semibold text-ink-muted">
                      {m.num}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-[1.5rem] lg:text-[1.7rem] font-medium text-ink-main mb-3">
                      {m.title}
                    </h3>
                    <p className="text-[0.96rem] text-ink-muted leading-relaxed">
                      {m.desc}
                    </p>
                  </div>
                </article>
              </HydrateCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
