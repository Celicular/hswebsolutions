"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";

const cells = [
  {
    name: "Frontend Systems",
    role: "React · Next.js · Responsive UI",
    image: "/images/redesign/stock-code.jpg",
    col: "lg:col-start-1",
    drift: "up",
    tiltDir: -1,
  },
  {
    name: "Backend Architecture",
    role: "Node.js · MySQL · APIs",
    image: "/images/redesign/stock-server.jpg",
    col: "lg:col-start-3",
    drift: "down",
    tiltDir: 1,
  },
  {
    name: "Interface Design",
    role: "Wireframes · Clarity · UX",
    image: "/images/redesign/stock-uiux.jpg",
    col: "lg:col-start-4",
    drift: "up",
    tiltDir: 1,
  },
  {
    name: "E-Commerce Builds",
    role: "Catalogs · Razorpay · UPI",
    image: "/images/redesign/stock-ecommerce.jpg",
    col: "lg:col-start-1",
    drift: "down",
    tiltDir: -1,
  },
  {
    name: "SEO & Growth",
    role: "Google Ads · Analytics",
    image: "/images/redesign/stock-analytics.jpg",
    col: "lg:col-start-2",
    drift: "up",
    tiltDir: -1,
  },
  {
    name: "Support & Hosting",
    role: "Backups · SSL · Updates",
    image: "/images/redesign/stock-hardware.jpg",
    col: "lg:col-start-4",
    drift: "down",
    tiltDir: 1,
  },
];

function MosaicTile({ cell, idx, progress }) {
  const tileRef = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const hoverRx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 260, damping: 22 });
  const hoverRy = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 260, damping: 22 });

  const start = 0.02 + idx * 0.05;
  const lock = start + 0.36;

  const y = useTransform(
    progress,
    [0, 0.5, 1],
    cell.drift === "up" ? [72, 0, -34] : [-58, 0, 32]
  );
  const rotateX = useTransform(progress, [start, lock], [cell.drift === "up" ? 26 : -22, 0]);
  const rotateY = useTransform(progress, [start, lock], [18 * cell.tiltDir, 0]);
  const skewY = useTransform(progress, [start, lock], [4 * cell.tiltDir, 0]);
  const scale = useTransform(progress, [start, lock], [0.84, 1]);
  const clipPath = useTransform(
    progress,
    [start, lock],
    ["inset(18% 12% 18% 12% round 40px)", "inset(0% 0% 0% 0% round 16px)"]
  );
  const imgScale = useTransform(progress, [start, 1], [1.24, 1.04]);
  const barScaleX = useTransform(progress, [start, lock], [0, 1]);
  const captionY = useTransform(progress, [start + 0.08, lock + 0.05], [26, 0]);

  const handleMove = (e) => {
    if (!tileRef.current) return;
    const rect = tileRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <motion.div
      ref={tileRef}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      style={{ y, perspective: 1200 }}
      className={`${cell.col} will-change-transform`}
    >
      <motion.div
        style={{ rotateX: hoverRx, rotateY: hoverRy, transformStyle: "preserve-3d" }}
        className="will-change-transform"
      >
        <motion.div
          style={{ rotateX, rotateY, skewY, scale, clipPath }}
          className="relative aspect-[4/5] overflow-hidden bg-[#05070c] group will-change-transform"
        >
          <motion.img
            style={{ scale: imgScale }}
            src={cell.image}
            alt={cell.name}
            className="h-full w-full object-cover object-center will-change-transform transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#05070c]/92 via-[#05070c]/22 to-transparent" />
          <motion.span
            style={{ scaleX: barScaleX }}
            className="absolute top-0 inset-x-0 h-[2px] bg-loud origin-left z-10"
          />
          <motion.div
            style={{ y: captionY }}
            className="absolute inset-x-0 bottom-0 p-7 will-change-transform"
          >
            <span className="block font-mono text-[0.68rem] font-semibold tracking-[0.16em] text-loud mb-1.5">
              0{idx + 1}
            </span>
            <h3 className="font-display text-[1.45rem] font-medium text-white leading-tight">
              {cell.name}
            </h3>
            <p className="text-[0.88rem] text-white/70 mt-1">{cell.role}</p>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function TeamMosaic() {
  const gridRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ["start end", "end start"],
  });

  return (
    <section className="w-full bg-main text-ink-main py-24 lg:py-36 border-b border-line overflow-x-clip">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-[24%_1fr] gap-8 lg:gap-16 mb-16">
          <p className="text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink-muted">
            Capabilities
          </p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-[clamp(2.4rem,4.6vw,4.2rem)] font-medium leading-[1.06] tracking-[-0.032em] text-ink-main max-w-[17ch] mb-5">
              The craft behind your digital success.
            </h2>
            <p className="text-[1.04rem] lg:text-[1.12rem] text-ink-muted leading-relaxed max-w-[54ch]">
              Focused specialists collaborating directly with you across design, engineering, search visibility, and ongoing care.
            </p>
          </motion.div>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 py-6">
          {cells.map((cell, idx) => (
            <MosaicTile key={cell.name} cell={cell} idx={idx} progress={scrollYProgress} />
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <Link
            href="/about"
            className="inline-flex items-center justify-center rounded-full border border-line-strong bg-main px-8 py-3.5 text-[0.92rem] font-semibold text-ink-main hover:bg-[#05070c] hover:text-white hover:border-[#05070c] transition-colors no-underline"
          >
            Meet the studio
          </Link>
        </div>
      </div>
    </section>
  );
}
