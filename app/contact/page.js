"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaTwitter, FaFacebook, FaLinkedin, FaInstagram } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import MapPlaceholder from "./components/MapPlaceholder";
import MultiStageEstimateForm from "./components/MultiStageEstimateForm";

export default function ContactPage() {
  const [formData, setFormData] = useState(null);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const name = urlParams.get("name");
    const email = urlParams.get("email");
    const mobile = urlParams.get("mobile");

    if (name || email || mobile) {
      setFormData({
        name: name || "",
        email: email || "",
        mobile: mobile || "",
      });
      setTimeout(() => {
        document.getElementById("estimate-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 300);
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-main text-ink-main overflow-x-clip">
      <Navbar />
      <main className="flex-1 flex flex-col">
        <section className="relative bg-[#05070c] text-white overflow-hidden">
          <div className="relative min-h-[58vh] lg:min-h-[66vh] flex flex-col justify-end overflow-hidden">
            <div className="absolute inset-0">
              <img
                src="/images/redesign/process-call.jpg"
                alt="Client consultation call"
                className="h-full w-full object-cover object-top opacity-75"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#05070c] via-[#05070c]/84 to-[#05070c]/18" />
              <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#05070c] to-transparent" />
            </div>

            <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-14 pt-36 sm:pt-44 lg:pt-48 pb-16 lg:pb-20">
              <div className="max-w-[780px]">
                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="text-[0.8rem] font-medium uppercase tracking-[0.16em] text-loud mb-5"
                >
                  Project Desk · Contact
                </motion.p>
                <motion.h1
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.08 }}
                  className="font-display text-[clamp(2.8rem,5.4vw,5rem)] font-medium leading-[1.03] tracking-[-0.035em] text-white mb-6 max-w-[16ch]"
                >
                  Start your project estimate.
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.16 }}
                  className="text-[1.06rem] lg:text-[1.15rem] text-white/75 leading-relaxed max-w-[54ch]"
                >
                  Share your goals, preferred stack, and timeline — we will follow up with a clear milestone plan within 24 hours.
                </motion.p>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full bg-main-alt border-t border-line py-20 lg:py-28" id="estimate-form">
          <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14">
            <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-8 items-start">
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6 }}
                className="rounded-2xl bg-main border border-line shadow-soft overflow-hidden"
              >
                <div className="px-7 py-7 sm:px-10 border-b border-line">
                  <p className="font-mono text-[0.74rem] font-medium tracking-[0.12em] uppercase text-ink-muted mb-2">
                    Multi-Stage Brief
                  </p>
                  <h2 className="font-display text-[1.7rem] sm:text-[2rem] font-medium tracking-[-0.025em] text-ink-main">
                    Get Your Estimate Now
                  </h2>
                </div>
                <div className="p-7 sm:p-10">
                  <MultiStageEstimateForm initialData={formData} />
                </div>
              </motion.div>

              <motion.aside
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: 0.08 }}
                className="relative rounded-2xl bg-[#05070c] text-white border border-white/10 overflow-hidden"
              >
                <img
                  src="/images/redesign/contact-card.jpg"
                  alt="Dark studio backdrop"
                  className="absolute inset-0 h-full w-full object-cover opacity-35"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#05070c]/80 via-[#05070c]/92 to-[#05070c]" />

                <div className="relative z-10 px-7 py-7 sm:px-9 border-b border-white/12">
                  <p className="font-mono text-[0.74rem] font-medium tracking-[0.12em] uppercase text-loud mb-2">
                    Direct Channels
                  </p>
                  <h2 className="font-display text-[1.7rem] sm:text-[2rem] font-medium tracking-[-0.025em] text-white">
                    Studio Contact
                  </h2>
                </div>

                <div className="relative z-10 p-7 sm:p-9 space-y-6">
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/6 border border-white/14 text-loud">
                      <FaPhone />
                    </span>
                    <div className="min-w-0">
                      <span className="block font-mono text-[0.72rem] uppercase tracking-[0.08em] text-white/50 mb-0.5">
                        Phone
                      </span>
                      <a href="tel:+919942868093" className="text-[0.96rem] font-medium text-white hover:text-loud transition-colors no-underline">
                        +91 9942868093
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/6 border border-white/14 text-loud">
                      <FaEnvelope />
                    </span>
                    <div className="min-w-0">
                      <span className="block font-mono text-[0.72rem] uppercase tracking-[0.08em] text-white/50 mb-0.5">
                        Email
                      </span>
                      <a href="mailto:hsg090907.jsr@gmail.com" className="text-[0.96rem] font-medium text-white hover:text-loud transition-colors break-all no-underline">
                        hsg090907.jsr@gmail.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/6 border border-white/14 text-loud">
                      <FaMapMarkerAlt />
                    </span>
                    <div className="min-w-0">
                      <span className="block font-mono text-[0.72rem] uppercase tracking-[0.08em] text-white/50 mb-0.5">
                        Address
                      </span>
                      <p className="text-[0.96rem] font-medium text-white/90 leading-relaxed">
                        Adityapur, Jamshedpur<br />Jharkhand 831013, India
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/6 border border-white/14 text-loud">
                      <FaClock />
                    </span>
                    <div className="min-w-0">
                      <span className="block font-mono text-[0.72rem] uppercase tracking-[0.08em] text-white/50 mb-0.5">
                        Hours
                      </span>
                      <p className="text-[0.96rem] font-medium text-white/90 leading-relaxed">
                        Mon - Fri: 9 AM - 6 PM IST<br />Sat - Sun: Closed
                      </p>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/12 flex items-center gap-3">
                    <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/16 text-white/75 transition-colors hover:border-loud hover:text-loud"><FaTwitter /></a>
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/16 text-white/75 transition-colors hover:border-loud hover:text-loud"><FaFacebook /></a>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/16 text-white/75 transition-colors hover:border-loud hover:text-loud"><FaLinkedin /></a>
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/16 text-white/75 transition-colors hover:border-loud hover:text-loud"><FaInstagram /></a>
                  </div>

                  <div className="pt-2">
                    <MapPlaceholder />
                  </div>
                </div>
              </motion.aside>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
