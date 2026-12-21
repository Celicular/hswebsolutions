"use client";

import { useState } from "react";
import { FaClipboardList, FaPencilRuler, FaCode, FaVial, FaRocket, FaCheck } from "react-icons/fa";
import SectionTitle from "./SectionTitle";

const processSteps = [
  {
    id: 1,
    step: "01",
    title: "Planning",
    icon: <FaClipboardList />,
    description:
      "We define goals, sitemap, timeline, and scope before writing a single line of code.",
    deliverables: ["Project roadmap", "Page structure & sitemap", "Fixed milestone estimate"],
  },
  {
    id: 2,
    step: "02",
    title: "Design",
    icon: <FaPencilRuler />,
    description:
      "We craft clean layouts, readable typography, and mobile-first views tailored to your brand.",
    deliverables: ["Desktop & mobile layouts", "Visual style system", "Review & feedback pass"],
  },
  {
    id: 3,
    step: "03",
    title: "Development",
    icon: <FaCode />,
    description:
      "We build the frontend, backend APIs, CMS, and integrations using modern frameworks.",
    deliverables: ["Next.js / React frontend", "Forms, database & checkout", "Live staging preview"],
  },
  {
    id: 4,
    step: "04",
    title: "Testing",
    icon: <FaVial />,
    description:
      "We check every screen size, speed metric, form validation, and SEO tag before launch.",
    deliverables: ["Cross-device testing", "Speed optimization", "Security & link review"],
  },
  {
    id: 5,
    step: "05",
    title: "Deployment",
    icon: <FaRocket />,
    description:
      "We launch your site cleanly with SSL, analytics, backups, and ongoing care options.",
    deliverables: ["Production deployment", "Search Console & GA4", "Post-launch support"],
  },
];

const ProcessFlowchart = () => {
  const [activeId, setActiveId] = useState(1);
  const current = processSteps.find((s) => s.id === activeId) || processSteps[0];

  return (
    <section className="border-t border-b border-line bg-main-alt py-22">
      <div className="mx-auto max-w-[1200px] px-6">
        <SectionTitle
          index="Our Process"
          title="How we build websites"
          subtitle="Five clear stages from initial planning to launch, with regular previews so you always know what is next."
          center
        />

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((step) => {
            const active = step.id === activeId;
            return (
              <button
                key={step.id}
                type="button"
                className={`flex flex-col gap-2.5 rounded-2xl border bg-accent p-5 text-left transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 ${
                  active
                    ? "border-loud shadow-soft"
                    : "border-line hover:border-line-strong"
                }`}
                onClick={() => setActiveId(step.id)}
              >
                <div className="mb-1 flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-loud-soft text-[0.95rem] text-loud">
                    {step.icon}
                  </span>
                  <span
                    className={`font-mono text-[0.78rem] font-semibold ${
                      active ? "text-loud" : "text-ink-muted"
                    }`}
                  >
                    {step.step}
                  </span>
                </div>
                <h3 className="text-[1.06rem] font-semibold text-ink-main">{step.title}</h3>
                <p className="text-[0.85rem] leading-relaxed text-ink-muted">{step.description}</p>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-line bg-accent p-6 shadow-soft md:flex-row md:items-center md:gap-8 md:p-8">
          <div className="max-w-[520px]">
            <span className="text-xs font-semibold uppercase tracking-[0.08em] text-loud">
              Stage {current.step}
            </span>
            <h3 className="mt-1 mb-1.5 text-[1.35rem] font-semibold text-ink-main">
              {current.title}
            </h3>
            <p className="text-[0.92rem] leading-relaxed text-ink-muted">{current.description}</p>
          </div>
          <ul className="flex min-w-[240px] list-none flex-col gap-2">
            {current.deliverables.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-[0.9rem] text-ink-secondary">
                <FaCheck className="shrink-0 text-xs text-loud" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ProcessFlowchart;
