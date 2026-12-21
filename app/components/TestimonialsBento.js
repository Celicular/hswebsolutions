"use client";

import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { FaQuoteLeft } from "react-icons/fa";

const scatterConfigs = [
  { x: -72, y: -56, rz: -9, rx: 22, ry: -26 },
  { x: -24, y: -88, rz: 6, rx: -20, ry: 14 },
  { x: 28, y: -74, rz: -7, rx: 26, ry: -16 },
  { x: 76, y: -52, rz: 10, rx: 20, ry: 28 },
  { x: -82, y: 66, rz: 8, rx: -24, ry: -22 },
  { x: -22, y: 92, rz: -6, rx: 28, ry: 16 },
  { x: 26, y: 80, rz: 7, rx: -22, ry: -18 },
  { x: 78, y: 58, rz: -11, rx: -20, ry: 26 },
];

function BentoTile({ idx, progress, className, children }) {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const hRx = useSpring(useTransform(my, [-0.5, 0.5], [9, -9]), { stiffness: 280, damping: 20 });
  const hRy = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 280, damping: 20 });

  const cfg = scatterConfigs[idx];
  const end = 0.78 + (idx % 4) * 0.055;

  const x = useTransform(progress, [0, end], [cfg.x, 0]);
  const y = useTransform(progress, [0, end], [cfg.y, 0]);
  const rotateZ = useTransform(progress, [0, end], [cfg.rz, 0]);
  const rotateX = useTransform(progress, [0, end], [cfg.rx, 0]);
  const rotateY = useTransform(progress, [0, end], [cfg.ry, 0]);
  const scale = useTransform(progress, [0, end], [0.76, 1]);
  const clipPath = useTransform(
    progress,
    [0, end],
    ["inset(10% 10% 10% 10% round 48px)", "inset(0% 0% 0% 0% round 16px)"]
  );
  const lineScale = useTransform(progress, [end - 0.15, end], [0, 1]);

  return (
    <motion.div
      ref={ref}
      onMouseMove={(e) => {
        if (!ref.current) return;
        const r = ref.current.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      style={{ x, y, perspective: 1200 }}
      className="will-change-transform"
    >
      <motion.div
        style={{ rotateX: hRx, rotateY: hRy, transformStyle: "preserve-3d" }}
        className="will-change-transform"
      >
        <motion.div
          style={{ rotateZ, rotateX, rotateY, scale, clipPath }}
          className={`relative overflow-hidden aspect-square will-change-transform ${className}`}
        >
          {children}
          <motion.span
            style={{ scaleX: lineScale }}
            className="pointer-events-none absolute bottom-0 inset-x-0 h-[2px] bg-loud origin-left"
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function TestimonialsBento() {
  const gridRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ["start end", "center center"],
  });

  return (
    <section className="w-full bg-main text-ink-main py-24 lg:py-36 border-b border-line overflow-x-clip">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-[24%_1fr] gap-8 lg:gap-16 mb-16">
          <p className="text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink-muted">
            Testimonials
          </p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-[clamp(2.4rem,4.6vw,4.2rem)] font-medium leading-[1.06] tracking-[-0.032em] text-ink-main max-w-[18ch] mb-5">
              What our clients say.
            </h2>
            <p className="text-[1.04rem] lg:text-[1.12rem] text-ink-muted leading-relaxed max-w-[54ch]">
              Feedback from retailers, medical stores, restaurants, and organizations running on our builds.
            </p>
          </motion.div>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 py-6">
          <BentoTile idx={0} progress={scrollYProgress} className="bg-[#05070c]">
            <img
              src="/images/redesign/team-2.jpg"
              alt="Client partner"
              className="h-full w-full object-cover object-top grayscale hover:grayscale-0 transition-all duration-500"
            />
          </BentoTile>

          <BentoTile
            idx={1}
            progress={scrollYProgress}
            className="bg-main-alt border border-line p-8 lg:p-9 flex flex-col justify-between"
          >
            <FaQuoteLeft className="text-loud text-xl" />
            <p className="font-display text-[1.2rem] lg:text-[1.35rem] leading-snug text-ink-main font-medium">
              Simple, fast, and reliable development. Smooth communication from kickoff to launch.
            </p>
            <div>
              <p className="text-[0.95rem] font-semibold text-ink-main">Online Medical Store</p>
              <p className="text-[0.8rem] text-ink-muted mt-0.5">Bhopal</p>
            </div>
          </BentoTile>

          <BentoTile
            idx={2}
            progress={scrollYProgress}
            className="bg-stone-card p-8 lg:p-9 flex flex-col justify-between text-[#090b0f]"
          >
            <span className="text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-[#090b0f]/65">
              Delivered
            </span>
            <div>
              <p className="font-display text-[3.8rem] lg:text-[4.6rem] font-semibold leading-none tracking-tight text-[#090b0f]">
                95+
              </p>
              <p className="text-[0.95rem] text-[#090b0f]/75 mt-3">
                Websites &amp; custom applications launched
              </p>
            </div>
          </BentoTile>

          <BentoTile idx={3} progress={scrollYProgress} className="bg-[#05070c]">
            <img
              src="/images/redesign/team-1.jpg"
              alt="Client lead"
              className="h-full w-full object-cover object-top grayscale hover:grayscale-0 transition-all duration-500"
            />
          </BentoTile>

          <BentoTile
            idx={4}
            progress={scrollYProgress}
            className="bg-[#05070c] p-8 lg:p-9 flex flex-col justify-between text-white"
          >
            <FaQuoteLeft className="text-loud text-xl" />
            <p className="font-display text-[1.2rem] lg:text-[1.35rem] leading-snug text-white">
              Exceptional web solutions that elevated how buyers discover our jewellery online.
            </p>
            <div>
              <p className="text-[0.95rem] font-semibold text-white">B.C. Sen Jewellers</p>
              <p className="text-[0.8rem] text-white/55 mt-0.5">Kolkata</p>
            </div>
          </BentoTile>

          <BentoTile
            idx={5}
            progress={scrollYProgress}
            className="bg-[#05070c] p-8 lg:p-9 flex flex-col justify-between text-white"
          >
            <span className="text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-white/55">
              Avg Rating
            </span>
            <div>
              <p className="font-display text-[4.2rem] lg:text-[5rem] font-semibold leading-none text-loud">
                4.9
              </p>
              <p className="text-[0.95rem] text-white/70 mt-3">
                Across 85+ verified business builds
              </p>
            </div>
          </BentoTile>

          <BentoTile idx={6} progress={scrollYProgress} className="bg-[#05070c]">
            <img
              src="/images/redesign/stock-workspace.jpg"
              alt="Web engineering workspace"
              className="h-full w-full object-cover"
            />
          </BentoTile>

          <BentoTile
            idx={7}
            progress={scrollYProgress}
            className="bg-main-alt border border-line p-8 lg:p-9 flex flex-col justify-between"
          >
            <span className="text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-ink-muted">
              Retention
            </span>
            <div>
              <p className="font-display text-[3.8rem] lg:text-[4.6rem] font-semibold leading-none text-ink-main">
                99%
              </p>
              <p className="text-[0.95rem] text-ink-muted mt-3">
                Clients staying on for ongoing updates &amp; care
              </p>
            </div>
          </BentoTile>
        </div>
      </div>
    </section>
  );
}
