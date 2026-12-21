"use client";

import {
  FaDatabase,
  FaShieldAlt,
  FaTachometerAlt,
  FaUserFriends,
  FaHeadset,
  FaRupeeSign,
} from "react-icons/fa";
import SectionTitle from "./SectionTitle";

const features = [
  {
    icon: <FaDatabase />,
    title: "Regular Backups",
    description:
      "Scheduled snapshots keep your site and customer data easy to restore whenever needed.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Security First",
    description:
      "SSL, clean server validation, and safe headers protect forms and business records.",
  },
  {
    icon: <FaTachometerAlt />,
    title: "Fast Load Times",
    description:
      "Lean code, optimized media, and server rendering keep pages snappy on mobile networks.",
  },
  {
    icon: <FaUserFriends />,
    title: "Direct Collaboration",
    description:
      "Work directly with the designers and engineers building your project from day one.",
  },
  {
    icon: <FaHeadset />,
    title: "Ongoing Support",
    description:
      "Reliable help after launch for updates, edits, bug fixes, and performance monitoring.",
  },
  {
    icon: <FaRupeeSign />,
    title: "Clear Pricing",
    description:
      "Written scope and milestone quotes up front so there are no surprise charges later.",
  },
];

const KeyFeatures = () => {
  return (
    <section className="border-t border-b border-line bg-main-alt py-22">
      <div className="mx-auto max-w-[1200px] px-6">
        <SectionTitle
          index="Features"
          title="Built to stay fast and dependable"
          subtitle="Every project includes the fundamentals that keep your website easy to manage and trustworthy for visitors."
          center
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <article
              key={f.title}
              className="rounded-2xl border border-line bg-accent p-7 shadow-soft transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-line-strong"
            >
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-loud-soft text-lg text-loud">
                {f.icon}
              </div>
              <h3 className="mb-2 text-[1.15rem] font-semibold text-ink-main">{f.title}</h3>
              <p className="text-[0.92rem] leading-relaxed text-ink-muted">{f.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KeyFeatures;
