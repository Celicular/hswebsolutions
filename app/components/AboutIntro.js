"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

const stats = [
  { target: 98, suffix: "%", label: "Mobile speed target across every production launch" },
  { target: 85, suffix: "+", label: "Local and national businesses partnered since 2020" },
  { target: 95, suffix: "+", label: "Custom websites, portals, and storefronts delivered" },
  { target: 24, suffix: "h", label: "Typical response window for active support inquiries" },
];

const clientLabels = [
  "B.C. Sen Jewellers",
  "Online Medical Store",
  "Pizzawale",
  "A.I.D.M Kolkata",
  "Adharshila Group",
];

function AnimatedStat({ target, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let rafId;
    const duration = 900;
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(target * eased));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {inView ? display : 0}
      {suffix}
    </span>
  );
}

export default function AboutIntro() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ["inset(12% 7% 12% 7% round 36px)", "inset(0% 0% 0% 0% round 16px)"]
  );
  const photoScale = useTransform(scrollYProgress, [0, 1], [1.14, 1]);
  const cardY = useTransform(scrollYProgress, [0, 1], [44, 0]);
  const lineScaleX = useTransform(scrollYProgress, [0.15, 0.95], [0, 1]);
  const headingY = useTransform(scrollYProgress, [0, 1], [36, 0]);

  return (
    <section
      id="about-studio"
      ref={sectionRef}
      className="w-full bg-main text-ink-main py-24 lg:py-36 border-b border-line overflow-x-clip"
    >
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14 grid grid-cols-1 lg:grid-cols-[24%_1fr] gap-12 lg:gap-16">
        <div className="flex flex-col justify-between gap-12">
          <p className="text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink-muted">
            About Us
          </p>

          <motion.div
            style={{ y: cardY, clipPath }}
            className="relative overflow-hidden bg-[#05070c] aspect-[4/5] w-full max-w-[380px] group will-change-transform"
          >
            <motion.img
              style={{ scale: photoScale }}
              src="/images/redesign/about-team.jpg"
              alt="Developers collaborating in studio"
              className="h-full w-full object-cover will-change-transform transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#05070c]/92 via-[#05070c]/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 flex flex-col gap-4">
              <p className="text-[0.98rem] leading-snug text-white font-medium">
                See how our engineering team approaches every build.
              </p>
              <Link
                href="/about"
                className="inline-flex w-full items-center justify-center rounded-full bg-white py-3 text-[0.86rem] font-semibold text-[#05070c] transition-colors hover:bg-loud hover:text-[#041009] no-underline"
              >
                More about us
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="flex flex-col justify-between">
          <motion.div style={{ y: headingY }} className="will-change-transform">
            <h2 className="font-display text-[clamp(2.4rem,4.7vw,4.35rem)] font-medium leading-[1.06] tracking-[-0.032em] text-ink-main max-w-[18ch] mb-7">
              Honest, experienced developers for the moments that matter most.
            </h2>
            <p className="text-[1.06rem] lg:text-[1.15rem] leading-relaxed text-ink-muted max-w-[60ch] mb-6">
              We are a practical web engineering studio based in Jamshedpur, partnering with founders, retailers, clinics, and teams who want clean websites that load quickly and convert consistently — without bloated agency overhead.
            </p>
            <Link
              href="/about"
              className="text-[0.96rem] font-medium text-ink-main underline underline-offset-4 hover:text-loud inline-block mb-16"
            >
              Learn more
            </Link>
          </motion.div>

          <div>
            <motion.div
              style={{ scaleX: lineScaleX }}
              className="h-px w-full bg-line origin-left"
            />
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 lg:gap-12 py-12">
              {stats.map((s, idx) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 34, rotateX: 38, scale: 0.84 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.68, delay: idx * 0.09, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformPerspective: 900 }}
                  className="will-change-transform"
                >
                  <p className="font-display text-[2.5rem] sm:text-[3.1rem] lg:text-[3.6rem] font-medium leading-none tracking-tight text-ink-main mb-3">
                    <AnimatedStat target={s.target} suffix={s.suffix} />
                  </p>
                  <p className="text-[0.86rem] leading-relaxed text-ink-muted max-w-[20ch]">
                    {s.label}
                  </p>
                </motion.div>
              ))}
            </div>
            <motion.div
              style={{ scaleX: lineScaleX }}
              className="h-px w-full bg-line origin-right"
            />

            <div className="pt-9 flex flex-wrap items-center gap-x-10 gap-y-4 text-ink-muted">
              {clientLabels.map((name, idx) => (
                <motion.span
                  key={name}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 0.78, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="font-display text-[0.92rem] font-semibold tracking-wide uppercase hover:opacity-100 hover:text-ink-main transition-opacity"
                >
                  {name}
                </motion.span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
