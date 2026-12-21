"use client";

import { motion } from "framer-motion";
import {
  FaReact, FaNodeJs, FaVuejs, FaAngular, FaAws, FaDocker,
  FaPhp, FaPython, FaWordpress, FaShopify, FaFigma, FaStripe,
} from "react-icons/fa";
import {
  SiNextdotjs, SiVercel, SiTailwindcss, SiMongodb,
  SiMysql, SiPostgresql, SiFirebase, SiGraphql,
} from "react-icons/si";

const groups = [
  {
    index: "01",
    label: "Frontend",
    items: [
      { icon: <FaReact />, name: "React" },
      { icon: <SiNextdotjs />, name: "Next.js" },
      { icon: <FaVuejs />, name: "Vue.js" },
      { icon: <FaAngular />, name: "Angular" },
      { icon: <SiTailwindcss />, name: "Tailwind" },
    ],
  },
  {
    index: "02",
    label: "Backend",
    items: [
      { icon: <FaNodeJs />, name: "Node.js" },
      { icon: <FaPython />, name: "Python" },
      { icon: <FaPhp />, name: "PHP" },
      { icon: <SiGraphql />, name: "GraphQL" },
    ],
  },
  {
    index: "03",
    label: "Databases",
    items: [
      { icon: <SiMongodb />, name: "MongoDB" },
      { icon: <SiMysql />, name: "MySQL" },
      { icon: <SiPostgresql />, name: "PostgreSQL" },
      { icon: <SiFirebase />, name: "Firebase" },
    ],
  },
  {
    index: "04",
    label: "Cloud & Tools",
    items: [
      { icon: <FaAws />, name: "AWS" },
      { icon: <SiVercel />, name: "Vercel" },
      { icon: <FaDocker />, name: "Docker" },
      { icon: <FaWordpress />, name: "WordPress" },
      { icon: <FaShopify />, name: "Shopify" },
      { icon: <FaFigma />, name: "Figma" },
      { icon: <FaStripe />, name: "Stripe" },
    ],
  },
];

export default function TechStack() {
  return (
    <section className="w-full bg-main text-ink-main py-20 lg:py-32 border-b border-line">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-[24%_1fr] gap-8 lg:gap-16 mb-14">
          <p className="text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink-muted">
            Technology Stack
          </p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-[clamp(2.2rem,4.4vw,3.9rem)] font-medium leading-[1.06] tracking-[-0.03em] text-ink-main max-w-[18ch] mb-5">
              Tools we build and ship with.
            </h2>
            <p className="text-[1.04rem] lg:text-[1.12rem] leading-relaxed text-ink-muted max-w-[56ch]">
              Proven ecosystems chosen for performance, maintainability, and fast team onboarding.
            </p>
          </motion.div>
        </div>

        <div className="border-t border-line">
          {groups.map((g, idx) => (
            <motion.div
              key={g.label}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -36 : 36, skewX: idx % 2 === 0 ? -4 : 4 }}
              whileInView={{ opacity: 1, x: 0, skewX: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-[24%_1fr] gap-6 lg:gap-16 py-9 lg:py-11 border-b border-line items-center"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-[0.78rem] font-semibold text-loud">
                  {g.index}
                </span>
                <h3 className="font-display text-[1.45rem] lg:text-[1.65rem] font-medium text-ink-main">
                  {g.label}
                </h3>
              </div>

              <div className="flex flex-wrap gap-3">
                {g.items.map((item, cIdx) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, scale: 0.72, y: 18, rotateZ: cIdx % 2 === 0 ? -6 : 6 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0, rotateZ: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      type: "spring",
                      stiffness: 340,
                      damping: 20,
                      delay: idx * 0.05 + cIdx * 0.045,
                    }}
                    whileHover={{ y: -4, scale: 1.05 }}
                    className="inline-flex items-center gap-3 rounded-xl border border-line bg-main-alt px-5 py-3.5 text-[0.94rem] font-medium text-ink-main transition-colors duration-200 hover:border-loud hover:bg-[#05070c] hover:text-white dark:hover:bg-[#0d121d]"
                  >
                    <span className="text-loud inline-flex text-[1.05rem]">{item.icon}</span>
                    <span>{item.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
