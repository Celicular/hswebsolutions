"use client";

import { useRef } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";

const PRESETS = {
  flip3d: (index) => ({
    initial: {
      opacity: 0,
      y: 64,
      rotateX: 30,
      rotateY: index % 2 === 0 ? -12 : 12,
      scale: 0.86,
      clipPath: "inset(16% 0% 0% 0% round 32px)",
    },
    animate: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      clipPath: "inset(0% 0% 0% 0% round 16px)",
    },
  }),
  shutter: () => ({
    initial: {
      opacity: 0,
      scale: 1.09,
      skewY: 2.5,
      clipPath: "inset(0% 48% 0% 48% round 40px)",
    },
    animate: {
      opacity: 1,
      scale: 1,
      skewY: 0,
      clipPath: "inset(0% 0% 0% 0% round 16px)",
    },
  }),
  diagonal: (index) => ({
    initial: {
      opacity: 0,
      x: index % 2 === 0 ? -42 : 42,
      y: 28,
      rotateZ: index % 2 === 0 ? -3.5 : 3.5,
      scale: 0.9,
      clipPath: "polygon(0% 0%, 0% 0%, 100% 100%, 100% 100%)",
    },
    animate: {
      opacity: 1,
      x: 0,
      y: 0,
      rotateZ: 0,
      scale: 1,
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
    },
  }),
  peel: (index) => ({
    initial: {
      opacity: 0,
      x: index % 2 === 0 ? -28 : 28,
      rotateY: index % 2 === 0 ? -34 : 34,
      scale: 0.88,
    },
    animate: {
      opacity: 1,
      x: 0,
      rotateY: 0,
      scale: 1,
    },
  }),
  vault: () => ({
    initial: {
      opacity: 0,
      y: 72,
      scale: 0.8,
      rotateX: -24,
      clipPath: "inset(100% 0% 0% 0% round 44px)",
    },
    animate: {
      opacity: 1,
      y: 0,
      scale: 1,
      rotateX: 0,
      clipPath: "inset(0% 0% 0% 0% round 16px)",
    },
  }),
  origami: (index) => {
    const dir = index % 2 === 0 ? 1 : -1;
    return {
      initial: {
        opacity: 0,
        y: 48,
        rotateX: 24,
        rotateY: 22 * dir,
        skewX: -6 * dir,
        scale: 0.83,
      },
      animate: {
        opacity: 1,
        y: 0,
        rotateX: 0,
        rotateY: 0,
        skewX: 0,
        scale: 1,
      },
    };
  },
};

export default function HydrateCard({
  children,
  variant = "flip3d",
  index = 0,
  delayStep = 0.08,
  tilt = true,
  scanLine = true,
  className = "",
  wrapperClassName = "",
  amount = 0.14,
}) {
  const outerRef = useRef(null);
  const inView = useInView(outerRef, { once: true, amount });
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const tiltX = useSpring(useTransform(pointerY, [-0.5, 0.5], [7, -7]), {
    stiffness: 260,
    damping: 22,
  });
  const tiltY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 260,
    damping: 22,
  });
  const sheenX = useSpring(useTransform(pointerX, [-0.5, 0.5], ["-120%", "120%"]), {
    stiffness: 180,
    damping: 26,
  });

  const presetFn = PRESETS[variant] || PRESETS.flip3d;
  const preset = presetFn(index);
  const baseDelay = (index % 4) * delayStep;

  const handleMouseMove = (e) => {
    if (!tilt || !outerRef.current) return;
    const rect = outerRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(px);
    pointerY.set(py);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      ref={outerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1200 }}
      className={`h-full ${wrapperClassName}`}
    >
      <motion.div
        style={{
          rotateX: tilt ? tiltX : 0,
          rotateY: tilt ? tiltY : 0,
          transformStyle: "preserve-3d",
        }}
        className="h-full will-change-transform"
      >
        <motion.div
          initial={preset.initial}
          animate={inView ? preset.animate : preset.initial}
          transition={{
            duration: 0.72,
            delay: baseDelay,
            ease: [0.16, 1, 0.3, 1],
          }}
          className={`relative h-full will-change-transform ${className}`}
        >
          {children}

          {scanLine && (
            <>
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0, opacity: 0 }}
                animate={inView ? { scaleX: [0, 1, 1], opacity: [1, 1, 0] } : { scaleX: 0, opacity: 0 }}
                transition={{
                  duration: 0.85,
                  delay: baseDelay + 0.14,
                  times: [0, 0.55, 1],
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-loud origin-left z-30"
              />
              <motion.span
                aria-hidden="true"
                initial={{ x: "-110%", opacity: 0 }}
                animate={inView ? { x: "110%", opacity: [0.5, 0.5, 0] } : { x: "-110%", opacity: 0 }}
                transition={{
                  duration: 0.9,
                  delay: baseDelay + 0.22,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent skew-x-[-18deg] z-20"
              />
            </>
          )}

          {tilt && (
            <motion.span
              aria-hidden="true"
              style={{ x: sheenX }}
              className="pointer-events-none absolute inset-y-0 left-1/2 w-1/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent skew-x-[-18deg] z-20"
            />
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}
