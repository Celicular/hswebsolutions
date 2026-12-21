"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const statsData = [
  { value: 85, suffix: "+", label: "Businesses Served" },
  { value: 95, suffix: "+", label: "Projects Delivered" },
  { value: 12000, suffix: "+", label: "Hours of Work" },
  { value: 99, suffix: "%", label: "Client Retention", accent: true },
];

function AnimatedNumber({ target, active }) {
  const [value, setValue] = useState(target);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!active || startedRef.current) return;
    startedRef.current = true;
    const duration = 900;
    const start = performance.now();
    let frameId;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [active, target]);

  return <>{value.toLocaleString("en-IN")}</>;
}

export default function StatsCounter() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section ref={ref} className="w-full bg-[#05070c] text-white border-y border-white/12">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14 py-14 lg:py-20 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0">
        {statsData.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: idx * 0.06 }}
            className={idx > 0 ? "lg:border-l lg:border-white/12 lg:pl-10" : ""}
          >
            <p
              className={`font-display text-[clamp(2.5rem,4.6vw,4.4rem)] font-medium leading-none tracking-tight tabular-nums ${
                stat.accent ? "text-loud" : "text-white"
              }`}
            >
              <AnimatedNumber target={stat.value} active={inView} />
              <span className="text-loud">{stat.suffix}</span>
            </p>
            <p className="text-[0.76rem] uppercase tracking-[0.12em] text-white/55 mt-3">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
