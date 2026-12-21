"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowRight, FaTimes, FaCheck } from "react-icons/fa";
import HydrateCard from "./HydrateCard";

const ServiceCard = ({ title, description, icon, benefits, technologies, methodologies, index, order = 0 }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (!isModalOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") setIsModalOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isModalOpen]);

  return (
    <>
      <HydrateCard variant="flip3d" index={order} delayStep={0.09} className="rounded-2xl overflow-hidden">
        <article className="group flex h-full flex-col justify-between rounded-2xl border border-line bg-main p-8 lg:p-10 transition-colors duration-300 hover:border-[#05070c] hover:bg-[#05070c] dark:hover:border-loud/70 dark:hover:bg-[#0d121d]">
        <div>
          <div className="mb-8 flex items-center justify-between gap-4">
            <div className="inline-flex h-13 w-13 items-center justify-center rounded-xl border border-line bg-main-alt text-lg text-ink-main transition-colors duration-300 group-hover:border-loud group-hover:bg-loud group-hover:text-[#041009]">
              {icon}
            </div>
            {index && (
              <span className="font-mono text-[0.78rem] font-semibold tracking-[0.14em] text-ink-muted transition-colors duration-300 group-hover:text-loud">
                {index}
              </span>
            )}
          </div>

          <h3 className="mb-4 font-display text-[clamp(1.55rem,2.1vw,2rem)] font-medium leading-[1.12] tracking-[-0.025em] text-ink-main transition-colors duration-300 group-hover:text-white">
            {title}
          </h3>

          <p className="mb-7 text-[0.98rem] leading-relaxed text-ink-muted transition-colors duration-300 group-hover:text-white/75">
            {description}
          </p>

          {technologies && technologies.length > 0 && (
            <div className="mb-8 flex flex-wrap gap-2">
              {technologies.slice(0, 3).map((tech, i) => (
                <span
                  key={i}
                  className="rounded-lg border border-line bg-main-alt px-3 py-1.5 font-mono text-[0.72rem] font-medium text-ink-secondary transition-colors duration-300 group-hover:border-white/15 group-hover:bg-white/5 group-hover:text-white/80"
                >
                  {tech.split(" ")[0]}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-3 border-t border-line pt-6 transition-colors duration-300 group-hover:border-white/15">
          <button
            type="button"
            className="flex-1 rounded-full border border-line-strong px-5 py-3 text-[0.88rem] font-medium text-ink-main transition-colors group-hover:border-white/30 group-hover:text-white hover:border-loud! hover:text-loud!"
            onClick={() => setIsModalOpen(true)}
          >
            View specs
          </button>
          <Link
            href={`/contact?service=${encodeURIComponent(title)}`}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#05070c] px-5 py-3 text-[0.88rem] font-semibold text-white transition-colors group-hover:bg-white group-hover:text-[#05070c] hover:bg-loud! hover:text-[#041009]! dark:bg-white dark:text-[#05070c] no-underline"
          >
            <span>Enquire</span>
            <FaArrowRight className="text-[0.72rem]" />
          </Link>
        </div>
        </article>
      </HydrateCard>

      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-300 flex items-center justify-center bg-[#05070c]/82 p-5 sm:p-8"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="max-h-[88vh] w-[min(680px,100%)] overflow-y-auto rounded-2xl border border-line bg-main p-8 sm:p-11 text-ink-main shadow-elev"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={`${title} specifications`}
            >
              <div className="mb-7 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-loud text-lg text-[#041009]">
                    {icon}
                  </div>
                  {index && (
                    <span className="font-mono text-[0.78rem] font-semibold tracking-[0.14em] text-ink-muted">
                      {index}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line-strong bg-main-alt text-ink-main transition-colors hover:border-loud hover:text-loud"
                  onClick={() => setIsModalOpen(false)}
                  aria-label="Close modal"
                >
                  <FaTimes />
                </button>
              </div>

              <h2 className="mb-3 font-display text-[clamp(1.9rem,3.4vw,2.6rem)] font-medium leading-[1.08] tracking-[-0.03em] text-ink-main">
                {title}
              </h2>
              <p className="mb-8 text-[1.02rem] leading-relaxed text-ink-muted">{description}</p>

              {benefits && (
                <div className="mb-7 border-t border-line pt-6">
                  <h4 className="mb-4 text-[0.78rem] font-medium uppercase tracking-[0.14em] text-ink-muted">
                    Key Benefits
                  </h4>
                  <ul className="flex list-none flex-col gap-3">
                    {benefits.map((b, i) => (
                      <li key={i} className="flex items-start gap-3 text-[0.96rem] text-ink-secondary">
                        <FaCheck className="mt-1.5 shrink-0 text-xs text-loud" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {technologies && (
                <div className="mb-7 border-t border-line pt-6">
                  <h4 className="mb-4 text-[0.78rem] font-medium uppercase tracking-[0.14em] text-ink-muted">
                    Technologies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {technologies.map((t, i) => (
                      <span
                        key={i}
                        className="rounded-lg border border-line bg-main-alt px-3 py-1.5 font-mono text-[0.76rem] font-medium text-ink-secondary"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {methodologies && (
                <div className="mb-8 border-t border-line pt-6">
                  <h4 className="mb-4 text-[0.78rem] font-medium uppercase tracking-[0.14em] text-ink-muted">
                    Approach
                  </h4>
                  <ul className="flex list-none flex-col gap-3">
                    {methodologies.map((m, i) => (
                      <li key={i} className="flex items-start gap-3 text-[0.96rem] text-ink-secondary">
                        <FaCheck className="mt-1.5 shrink-0 text-xs text-loud" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <Link
                href={`/contact?service=${encodeURIComponent(title)}`}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#05070c] px-6 py-4 text-[0.94rem] font-semibold text-white transition-colors hover:bg-loud hover:text-[#041009] dark:bg-white dark:text-[#05070c] dark:hover:bg-loud dark:hover:text-[#041009] no-underline"
                onClick={() => setIsModalOpen(false)}
              >
                <span>Request estimate for {title}</span>
                <FaArrowRight className="text-[0.74rem]" />
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ServiceCard;
