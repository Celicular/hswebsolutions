"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import HydrateCard from "../../components/HydrateCard";

const dossier = [
  { label: "Founded", value: "2020" },
  { label: "Headquarters", value: "Adityapur, Jamshedpur" },
  { label: "Focus", value: "Web Apps, E-Com & Ads" },
  { label: "Shipped", value: "95+ Client Projects" },
  { label: "Approach", value: "Milestone-based Delivery" },
];

const timelineData = [
  {
    year: "2020",
    title: "Foundation",
    description: "Started as a focused development team helping local businesses stay visible and accessible online.",
  },
  {
    year: "2021",
    title: "First Anchor Clients",
    description: "Delivered flagship sites for retail, healthcare, and education organizations with a reputation for reliability.",
  },
  {
    year: "2022",
    title: "Service Expansion",
    description: "Added technical SEO, Google Ads funnels, and full-stack e-commerce builds with payment gateways.",
  },
  {
    year: "2023",
    title: "Regional Reach",
    description: "Expanded collaborations across Jharkhand, West Bengal, and Madhya Pradesh with repeat client retainers.",
  },
  {
    year: "2024",
    title: "Internal Tooling",
    description: "Launched proposal tracking, milestone invoicing, and automated estimation pipelines for smoother delivery.",
  },
  {
    year: "2025+",
    title: "Automation & Scale",
    description: "Continuing to sharpen Next.js engineering, cloud infrastructure, and practical workflow automations.",
  },
];

function TimelineRow({ item, idx }) {
  const rowRef = useRef(null);
  const inView = useInView(rowRef, { once: true, amount: 0.15 });

  return (
    <div ref={rowRef} className="relative" style={{ perspective: 1000 }}>
      <span className="pointer-events-none absolute -left-[29px] sm:-left-[45px] top-11 h-2.5 w-2.5 rounded-full bg-loud ring-4 ring-main z-10" />
      <motion.article
        initial={{
          opacity: 0,
          x: 42,
          rotateX: 20,
          clipPath: "inset(0% 100% 0% 0% round 12px)",
        }}
        animate={
          inView
            ? {
                opacity: 1,
                x: 0,
                rotateX: 0,
                clipPath: "inset(0% 0% 0% 0% round 0px)",
              }
            : {
                opacity: 0,
                x: 42,
                rotateX: 20,
                clipPath: "inset(0% 100% 0% 0% round 12px)",
              }
        }
        transition={{ duration: 0.68, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
        className="grid grid-cols-1 sm:grid-cols-[120px_1fr] lg:grid-cols-[150px_280px_1fr] gap-4 lg:gap-8 py-8 lg:py-10 border-b border-line items-baseline will-change-transform"
      >
        <span className="font-display text-[1.9rem] lg:text-[2.2rem] font-medium leading-none text-loud tabular-nums">
          {item.year}
        </span>
        <h3 className="font-display text-[1.35rem] lg:text-[1.55rem] font-medium text-ink-main">
          {item.title}
        </h3>
        <p className="text-[0.98rem] lg:text-[1.02rem] leading-relaxed text-ink-muted sm:col-start-2 lg:col-start-3 max-w-[56ch]">
          {item.description}
        </p>
      </motion.article>
    </div>
  );
}

const Timeline = () => {
  const listRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 80%", "end 55%"],
  });
  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="timeline-section" className="w-full bg-main text-ink-main py-20 lg:py-32 border-b border-line">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-[24%_1fr] gap-8 lg:gap-16 mb-14">
          <p className="text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink-muted">
            Studio Timeline
          </p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-[clamp(2.2rem,4.4vw,3.9rem)] font-medium leading-[1.06] tracking-[-0.03em] text-ink-main max-w-[16ch] mb-5">
              Built steadily since 2020.
            </h2>
            <p className="text-[1.04rem] lg:text-[1.12rem] leading-relaxed text-ink-muted max-w-[54ch]">
              Milestones that shaped our engineering habits, client process, and service stack.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[24%_1fr] gap-12 lg:gap-16 items-start">
          <div className="lg:sticky lg:top-28">
            <HydrateCard variant="peel" index={0} className="rounded-2xl overflow-hidden">
              <aside className="rounded-2xl bg-stone-card text-[#090b0f] p-7 sm:p-8">
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#090b0f]/15 font-mono text-[0.72rem] font-semibold tracking-[0.14em] uppercase">
                  <span>Studio Dossier</span>
                  <span className="text-[#008c48]">HS // IN-JH</span>
                </div>
                <div className="flex flex-col gap-4">
                  {dossier.map((item, idx) => (
                    <div
                      key={item.label}
                      className={`flex flex-col gap-1 ${
                        idx < dossier.length - 1 ? "pb-4 border-b border-[#090b0f]/12" : ""
                      }`}
                    >
                      <span className="font-mono text-[0.72rem] uppercase tracking-[0.08em] text-[#272d38]">
                        {item.label}
                      </span>
                      <strong className="font-display text-[1.05rem] font-medium text-[#090b0f]">
                        {item.value}
                      </strong>
                    </div>
                  ))}
                </div>
              </aside>
            </HydrateCard>
          </div>

          <div ref={listRef} className="relative border-t border-line pl-6 sm:pl-10">
            <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-px bg-line" />
            <motion.div
              aria-hidden="true"
              style={{ scaleY: spineScaleY }}
              className="pointer-events-none absolute left-0 top-0 bottom-0 w-[2px] -ml-[0.5px] bg-loud origin-top"
            />
            {timelineData.map((item, idx) => (
              <TimelineRow key={item.year} item={item} idx={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
