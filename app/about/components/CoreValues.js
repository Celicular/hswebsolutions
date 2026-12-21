"use client";

import { motion } from "framer-motion";
import { FaLightbulb, FaUsers, FaRocket, FaHandshake, FaChartLine, FaGlobe } from "react-icons/fa";
import HydrateCard from "../../components/HydrateCard";

const values = [
  { icon: <FaLightbulb />, title: "Practical Innovation", desc: "Modern tools picked for durability and speed — never hype for its own sake." },
  { icon: <FaUsers />, title: "Client-First Scope", desc: "Your goals, buyers, and constraints shape every layout and technical choice." },
  { icon: <FaRocket />, title: "Execution Quality", desc: "Tight spacing, fast interactions, and clean markup across desktop and mobile." },
  { icon: <FaHandshake />, title: "Transparent Terms", desc: "Written milestones, honest estimates, and direct communication with no surprises." },
  { icon: <FaChartLine />, title: "Outcome Focus", desc: "Sites built to generate calls, inquiries, and orders — not just screenshots." },
  { icon: <FaGlobe />, title: "Built to Adapt", desc: "Modular foundations that make adding features, pages, or campaigns painless." },
];

export default function CoreValues() {
  return (
    <section className="w-full bg-main-alt text-ink-main py-20 lg:py-32 border-b border-line">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-[24%_1fr] gap-8 lg:gap-16 mb-14">
          <p className="text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink-muted">
            Operating Principles
          </p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-[clamp(2.2rem,4.4vw,3.9rem)] font-medium leading-[1.06] tracking-[-0.03em] text-ink-main max-w-[18ch] mb-5">
              How we think about our work.
            </h2>
            <p className="text-[1.04rem] lg:text-[1.12rem] leading-relaxed text-ink-muted max-w-[56ch]">
              Six principles that guide design decisions, code reviews, and client relationships.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((v, i) => (
            <HydrateCard
              key={v.title}
              variant={i % 2 === 0 ? "origami" : "diagonal"}
              index={i}
              delayStep={0.08}
              className="rounded-2xl overflow-hidden"
            >
              <article className="group h-full rounded-2xl border border-line bg-main p-8 lg:p-10 flex flex-col justify-between gap-8 transition-colors duration-300 hover:border-[#05070c] hover:bg-[#05070c] dark:hover:border-loud/70 dark:hover:bg-[#0d121d]">
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-main-alt text-lg text-ink-main transition-colors duration-300 group-hover:border-loud group-hover:bg-loud group-hover:text-[#041009]">
                    {v.icon}
                  </span>
                  <span className="font-display text-[2rem] font-medium leading-none text-ink-muted/50 tabular-nums transition-colors duration-300 group-hover:text-loud">
                    0{i + 1}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-[clamp(1.4rem,1.9vw,1.75rem)] font-medium leading-[1.15] tracking-[-0.025em] text-ink-main mb-3 transition-colors duration-300 group-hover:text-white">
                    {v.title}
                  </h3>
                  <p className="text-[0.98rem] leading-relaxed text-ink-muted transition-colors duration-300 group-hover:text-white/75">
                    {v.desc}
                  </p>
                </div>
              </article>
            </HydrateCard>
          ))}
        </div>
      </div>
    </section>
  );
}
