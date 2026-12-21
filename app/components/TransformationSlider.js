"use client";

import { useRef, useState } from "react";
import { FaArrowsAltH, FaArrowRight, FaCheckCircle, FaBolt, FaShieldAlt } from "react-icons/fa";
import SectionTitle from "./SectionTitle";

const TransformationSlider = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const sliderRef = useRef(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPosition(Math.min(Math.max(pct, 8), 92));
  };

  const handlePointerDown = (e) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const presets = [
    { label: "Before", pos: 82 },
    { label: "Split", pos: 50 },
    { label: "After", pos: 18 },
  ];

  return (
    <section className="bg-main py-22">
      <div className="mx-auto max-w-[1200px] px-6">
        <SectionTitle
          index="Before & After"
          title="See the difference a clean redesign makes"
          subtitle="Drag across the frame to compare a cluttered legacy layout against a modern, structured build."
          center
        />

        <div className="overflow-hidden rounded-2xl border border-line shadow-elev">
          <div
            className="relative h-[520px] w-full cursor-ew-resize touch-none select-none md:h-[460px]"
            ref={sliderRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            <div className="absolute inset-0">
              <div className="flex h-full w-full flex-col justify-between bg-[#080c14] p-5 text-[#f1f5f9] md:px-9 md:py-7">
                <div className="flex items-center justify-between border-b border-slate-400/15 pb-4">
                  <span className="text-[0.98rem] font-bold">Jamshedpur Dental Care</span>
                  <div className="hidden gap-6 text-[0.85rem] text-[#94a3b8] md:flex">
                    <span>Treatments</span>
                    <span>Doctors</span>
                    <span>Reviews</span>
                  </div>
                  <span className="rounded-full bg-[#00bf63] px-4 py-1.5 text-[0.8rem] font-semibold text-[#041009]">
                    Book Visit
                  </span>
                </div>

                <div className="grid grid-cols-1 items-center gap-5 md:grid-cols-[1.3fr_0.7fr] md:gap-8">
                  <div>
                    <h3 className="mb-3 text-[clamp(1.5rem,2.5vw,2.15rem)] leading-[1.15] text-[#f8fafc]">
                      Dental care made easy to book online.
                    </h3>
                    <p className="mb-5 max-w-[44ch] text-[0.94rem] leading-relaxed text-[#94a3b8]">
                      Clear service details, honest fees, patient reviews, and instant appointment
                      requests built for mobile visitors.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full bg-[#00bf63] px-4.5 py-2.5 text-[0.84rem] font-semibold text-[#041009]">
                        Schedule Visit <FaArrowRight />
                      </span>
                      <span className="rounded-full bg-[#151e30] px-4.5 py-2.5 text-[0.84rem] font-medium text-[#f1f5f9]">
                        Call Clinic
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-3.5 rounded-2xl border border-slate-400/15 bg-[#0d1320] p-5">
                    <div className="flex items-baseline justify-between border-b border-slate-400/10 pb-2.5">
                      <strong className="text-xl text-[#00bf63]">4.9 / 5</strong>
                      <span className="text-[0.8rem] text-[#94a3b8]">640+ Reviews</span>
                    </div>
                    <div className="flex items-baseline justify-between border-b border-slate-400/10 pb-2.5">
                      <strong className="text-xl text-[#00bf63]">+44%</strong>
                      <span className="text-[0.8rem] text-[#94a3b8]">Online Bookings</span>
                    </div>
                    <div className="flex items-baseline justify-between">
                      <strong className="text-xl text-[#00bf63]">98</strong>
                      <span className="text-[0.8rem] text-[#94a3b8]">Mobile Speed</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-7 border-t border-slate-400/15 pt-4 text-[0.85rem] text-[#cbd5e1]">
                  <span className="inline-flex items-center gap-2">
                    <FaBolt className="text-[#00bf63]" /> Fast Mobile UX
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <FaCheckCircle className="text-[#00bf63]" /> Clear Pricing
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <FaShieldAlt className="text-[#00bf63]" /> Local SEO Ready
                  </span>
                </div>
              </div>
              <span className="absolute right-4 bottom-4 z-4 rounded-full bg-[#00bf63] px-3.5 py-1 text-xs font-semibold text-[#041009]">
                After
              </span>
            </div>

            <div
              className="absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <div className="flex h-full w-full flex-col justify-between bg-[#e5e7eb] font-[Arial,Helvetica,sans-serif] text-[#1f2937]">
                <div className="bg-[#3d5a80] p-5 text-center text-white">
                  <h3 className="mb-2 font-serif text-xl text-white">
                    WELCOME TO MY WEBSITE.COM
                  </h3>
                  <div className="flex justify-center gap-5 text-[0.78rem] underline">
                    <span>HOME</span>
                    <span>ABOUT</span>
                    <span>SERVICES</span>
                    <span>CONTACT</span>
                  </div>
                </div>
                <div className="mx-auto w-[min(560px,86%)] border border-slate-300 bg-white p-8 text-center">
                  <h4 className="mb-3 font-serif text-[1.3rem] text-[#3d5a80]">
                    Welcome to our clinic homepage!
                  </h4>
                  <p className="mb-5 text-[0.9rem] leading-relaxed text-[#4b5563]">
                    A dated static site built without mobile layout or clear hierarchy. Visitors
                    have to zoom in just to locate timings or phone numbers.
                  </p>
                  <div className="flex justify-center gap-3">
                    <span className="border-2 border-gray-100 bg-[#d1d5db] px-3.5 py-1.5 text-[0.78rem] font-bold [border-style:outset]">
                      CLICK HERE
                    </span>
                    <span className="border-2 border-gray-100 bg-[#d1d5db] px-3.5 py-1.5 text-[0.78rem] font-bold [border-style:outset]">
                      READ MORE
                    </span>
                  </div>
                </div>
                <div className="bg-[#374151] p-3.5 text-center text-[0.76rem] text-[#d1d5db]">
                  Copyright 2019 · Best viewed on desktop
                </div>
              </div>
              <span className="absolute bottom-4 left-4 z-4 rounded-full bg-[#1f2937] px-3.5 py-1 text-xs font-semibold text-white">
                Before
              </span>
            </div>

            <div
              className="pointer-events-none absolute top-0 bottom-0 z-10 w-0.5 -translate-x-1/2 bg-loud"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 left-1/2 flex h-10.5 w-10.5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-loud text-[0.95rem] text-loud-ink shadow-elev">
                <FaArrowsAltH />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5 flex justify-center gap-2">
          {presets.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => setSliderPosition(preset.pos)}
              className={`rounded-full border px-4 py-1.5 text-[0.82rem] font-medium transition-colors ${
                Math.abs(sliderPosition - preset.pos) < 5
                  ? "border-loud bg-loud-soft text-loud"
                  : "border-line bg-accent text-ink-secondary hover:border-loud hover:text-loud"
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TransformationSlider;
