"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FaArrowRight, FaCheck } from "react-icons/fa";
import HydrateCard from "../../components/HydrateCard";

const hostingPlans = [
  {
    code: "HOST-01",
    title: "Shared Hosting",
    subtitle: "For small business sites & brochures",
    variant: "light",
    features: [
      "99.9% uptime SLA",
      "Free SSL certificate",
      "Automated daily backups",
      "Managed control panel",
      "Email & DNS setup",
    ],
  },
  {
    code: "HOST-02",
    title: "VPS Hosting",
    subtitle: "For growing stores & custom apps",
    variant: "dark",
    recommended: true,
    features: [
      "Dedicated CPU & RAM resources",
      "Root access & custom configs",
      "Enhanced firewall & monitoring",
      "Scheduled off-site snapshots",
      "Priority response times",
      "Ideal for medium-to-high traffic",
    ],
  },
  {
    code: "HOST-03",
    title: "Cloud Hosting",
    subtitle: "For auto-scaling & mission-critical apps",
    variant: "stone",
    features: [
      "Auto-scaling across demand spikes",
      "Distributed load balancing",
      "DDoS protection & edge caching",
      "Real-time uptime alerts",
      "High-speed SSD storage",
    ],
  },
];

export default function ServicesHosting() {
  return (
    <section className="w-full bg-main-alt text-ink-main py-20 lg:py-32 border-b border-line">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-[24%_1fr] gap-8 lg:gap-16 mb-14">
          <p className="text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink-muted">
            Infrastructure
          </p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-[clamp(2.2rem,4.4vw,3.9rem)] font-medium leading-[1.06] tracking-[-0.03em] text-ink-main max-w-[16ch] mb-5">
              Managed hosting tiers.
            </h2>
            <p className="text-[1.04rem] lg:text-[1.12rem] leading-relaxed text-ink-muted max-w-[56ch]">
              Reliable deployment environments matched to your traffic profile and security requirements.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {hostingPlans.map((plan, idx) => {
            const isDark = plan.variant === "dark";
            const isStone = plan.variant === "stone";

            const cardClass = isDark
              ? "bg-[#05070c] text-white border border-loud/50"
              : isStone
              ? "bg-stone-card text-[#090b0f] border border-[#090b0f]/10"
              : "bg-main text-ink-main border border-line";

            const dividerClass = isDark
              ? "border-white/15"
              : isStone
              ? "border-[#090b0f]/15"
              : "border-line";

            const codeClass = isDark
              ? "text-loud"
              : isStone
              ? "text-[#008c48]"
              : "text-ink-muted";

            const titleClass = isDark
              ? "text-white"
              : isStone
              ? "text-[#090b0f]"
              : "text-ink-main";

            const subClass = isDark
              ? "text-white/70"
              : isStone
              ? "text-[#272d38]"
              : "text-ink-muted";

            const featureClass = isDark
              ? "text-white/85"
              : isStone
              ? "text-[#272d38]"
              : "text-ink-secondary";

            const iconClass = isDark
              ? "text-loud"
              : isStone
              ? "text-[#008c48]"
              : "text-loud";

            const ctaClass = isDark
              ? "bg-loud text-[#041009] hover:bg-white hover:text-[#05070c]"
              : isStone
              ? "bg-[#05070c] text-white hover:bg-loud hover:text-[#041009]"
              : "bg-[#05070c] text-white hover:bg-loud hover:text-[#041009] dark:bg-white dark:text-[#05070c] dark:hover:bg-loud dark:hover:text-[#041009]";

            return (
              <HydrateCard
                key={plan.code}
                variant={idx === 1 ? "shutter" : "vault"}
                index={idx}
                delayStep={0.11}
                className="rounded-2xl overflow-hidden"
              >
                <article
                  className={`h-full rounded-2xl p-8 lg:p-11 flex flex-col justify-between gap-8 ${cardClass}`}
                >
                <div>
                  <div className={`pb-7 border-b ${dividerClass}`}>
                    <p className={`font-mono text-[0.76rem] font-semibold uppercase tracking-[0.14em] mb-4 ${codeClass}`}>
                      {plan.recommended ? `${plan.code} · Recommended` : plan.code}
                    </p>
                    <h3 className={`font-display text-[clamp(2rem,2.8vw,2.6rem)] font-medium leading-[1.08] tracking-[-0.03em] mb-3 ${titleClass}`}>
                      {plan.title}
                    </h3>
                    <p className={`text-[0.98rem] leading-relaxed ${subClass}`}>
                      {plan.subtitle}
                    </p>
                  </div>

                  <ul className="list-none flex flex-col gap-4 pt-8">
                    {plan.features.map((f) => (
                      <li key={f} className={`flex items-start gap-3 text-[0.98rem] leading-snug ${featureClass}`}>
                        <FaCheck className={`text-xs shrink-0 mt-1.5 ${iconClass}`} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/contact?service=${encodeURIComponent(plan.title)}`}
                  className={`inline-flex w-full items-center justify-center gap-2.5 rounded-full px-6 py-4 text-[0.92rem] font-semibold transition-colors no-underline ${ctaClass}`}
                >
                  <span>Enquire about {plan.title}</span>
                  <FaArrowRight className="text-[0.72rem]" />
                </Link>
                </article>
              </HydrateCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
