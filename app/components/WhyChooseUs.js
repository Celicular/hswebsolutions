"use client";

import Link from "next/link";
import {
  FaProjectDiagram,
  FaMoneyBillWave,
  FaClock,
  FaUsers,
  FaMobileAlt,
  FaHeadset,
  FaArrowRight,
} from "react-icons/fa";

const pillars = [
  {
    num: "01",
    title: "Streamlined Project Management",
    icon: <FaProjectDiagram />,
    description: "Clear weekly milestones, shared staging links, and documented scope keep every build predictable.",
  },
  {
    num: "02",
    title: "Sensible, Fixed Pricing",
    icon: <FaMoneyBillWave />,
    description: "Production-grade websites scoped for real business budgets — no surprise agency retainers.",
  },
  {
    num: "03",
    title: "On-Schedule Delivery",
    icon: <FaClock />,
    description: "We commit to realistic timelines and ship steadily instead of stalling after kickoff.",
  },
  {
    num: "04",
    title: "Hands-On Engineering Team",
    icon: <FaUsers />,
    description: "Developers, designers, and ad specialists collaborating directly on your launch.",
  },
  {
    num: "05",
    title: "Mobile-First Interfaces",
    icon: <FaMobileAlt />,
    description: "Every page is engineered for thumbs, small screens, and quick scanning before desktop polish.",
  },
  {
    num: "06",
    title: "Long-Term Support",
    icon: <FaHeadset />,
    description: "After launch, we stay available for updates, hosting care, analytics checks, and growth iterations.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="bg-main border-t border-line py-20 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <span className="block text-xs font-semibold uppercase tracking-[0.08em] text-loud mb-3">
              Why HS Web Solutions
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink-main leading-tight">
              A practical digital partner built for execution.
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-ink-secondary">
              We skip agency jargon and heavy templates. Instead, we focus on clean engineering, crisp design hierarchy, measurable speed, and honest communication from brief to launch.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-main-alt border border-line p-5">
                <strong className="block font-display text-3xl font-bold text-ink-main">
                  95+
                </strong>
                <span className="mt-1 block text-xs text-ink-muted">
                  Websites & apps delivered
                </span>
              </div>
              <div className="rounded-2xl bg-main-alt border border-line p-5">
                <strong className="block font-display text-3xl font-bold text-ink-main">
                  100%
                </strong>
                <span className="mt-1 block text-xs text-ink-muted">
                  Code & domain ownership
                </span>
              </div>
            </div>

            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-loud hover:bg-loud-hover text-loud-ink font-semibold text-sm px-6 py-3.5 transition-colors"
            >
              <span>Read Our Studio Story</span>
              <FaArrowRight />
            </Link>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillars.map((pillar) => (
              <article
                key={pillar.num}
                className="flex flex-col gap-3 rounded-2xl bg-accent border border-line shadow-soft p-6 transition-all duration-200 hover:border-line-strong hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-sm font-semibold text-loud">
                    {pillar.num}
                  </span>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-loud-soft text-loud text-sm">
                    {pillar.icon}
                  </div>
                </div>
                <h3 className="mt-1 font-display text-lg font-semibold text-ink-main">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
