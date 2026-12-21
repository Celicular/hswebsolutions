"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaSearch, FaFileAlt, FaRupeeSign, FaTasks, FaArrowRight } from "react-icons/fa";

const summaryCols = [
  {
    num: "01",
    icon: FaFileAlt,
    title: "Scope & Deliverables",
    desc: "Inspect approved pages, stack, and inclusions.",
  },
  {
    num: "02",
    icon: FaRupeeSign,
    title: "Payment Status",
    desc: "See paid installments, balances, and due dates.",
  },
  {
    num: "03",
    icon: FaTasks,
    title: "Milestone Progress",
    desc: "Follow delivery phases from kickoff to launch.",
  },
];

export default function ProposalTracker() {
  const router = useRouter();
  const [proposalId, setProposalId] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!proposalId.trim()) {
      setError("Please enter a proposal ID");
      return;
    }

    if (!/^PROP\d{4}$/i.test(proposalId.trim())) {
      setError("Invalid format. Use format: PROP0001");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`/api/proposals/${proposalId.trim()}`);
      if (!response.ok) {
        throw new Error("Proposal not found");
      }
      setSuccess(`Found proposal ${proposalId.trim()}! Redirecting...`);
      setTimeout(() => {
        router.push(`/proposals/${proposalId.trim()}`);
      }, 400);
    } catch (err) {
      setError(err.message || "Failed to find proposal");
      setProposalId("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="track-proposal"
      className="w-full bg-main-alt text-ink-main border-b border-line py-20 lg:py-32"
    >
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-[24%_1fr] gap-8 lg:gap-16 mb-14">
          <p className="text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink-muted">
            01 / Live Proposal Lookup
          </p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-[clamp(2.4rem,4.6vw,4.2rem)] font-medium leading-[1.06] tracking-[-0.032em] text-ink-main max-w-[18ch] mb-5">
              Track your project proposal.
            </h2>
            <p className="text-[1.04rem] lg:text-[1.12rem] text-ink-muted leading-relaxed max-w-[58ch]">
              Enter your proposal ID to view milestone breakdown, payment status, and downloadable invoices.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, delay: 0.06 }}
          className="rounded-2xl bg-main border border-line-strong p-8 sm:p-10 lg:p-14 shadow-soft"
        >
          <form onSubmit={handleSearch} className="mb-12">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <label
                htmlFor="proposal-id-input"
                className="text-[0.78rem] font-mono font-semibold uppercase tracking-[0.14em] text-ink-muted"
              >
                Proposal Reference Number
              </label>
              <span className="text-[0.78rem] font-mono text-ink-muted">
                Format: PROP0001
              </span>
            </div>

            <div className="flex flex-col md:flex-row gap-3.5">
              <input
                id="proposal-id-input"
                type="text"
                placeholder="e.g., PROP0001"
                value={proposalId}
                onChange={(e) => {
                  setProposalId(e.target.value.toUpperCase());
                  if (error) setError("");
                }}
                className="flex-1 px-6 py-4 rounded-xl bg-recessed border border-line-strong text-ink-main placeholder:text-ink-muted font-mono text-lg tracking-[0.06em] uppercase focus:outline-none focus:border-loud disabled:opacity-60 transition-colors"
                disabled={loading}
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-3 px-9 py-4 rounded-xl bg-[#05070c] dark:bg-loud text-white dark:text-[#041009] hover:bg-[#00BF63] hover:text-[#041009] dark:hover:bg-loud-hover font-semibold text-[0.96rem] transition-colors disabled:opacity-60 shrink-0"
                disabled={loading}
              >
                <FaSearch className="text-sm" />
                <span>{loading ? "Searching..." : "Track Proposal"}</span>
              </button>
            </div>

            {error && (
              <div
                role="alert"
                className="mt-5 px-5 py-4 rounded-xl bg-status-err-bg border border-status-err text-status-err text-[0.95rem] font-medium"
              >
                {error}
              </div>
            )}
            {success && (
              <div
                role="status"
                className="mt-5 px-5 py-4 rounded-xl bg-loud-soft border border-loud-border text-status-ok text-[0.95rem] font-medium"
              >
                {success}
              </div>
            )}

            <p className="mt-5 text-[0.92rem] text-ink-muted">
              Do not have a proposal ID yet?{" "}
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-ink-main hover:text-loud font-medium underline underline-offset-4 transition-colors"
              >
                <span>Request an estimate</span>
                <FaArrowRight className="text-[0.68rem]" />
              </Link>{" "}
              to get started.
            </p>
          </form>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 pt-10 border-t border-line">
            {summaryCols.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.num}
                  className={idx > 0 ? "md:border-l md:border-line md:pl-10" : ""}
                >
                  <div className="flex items-center justify-between mb-5">
                    <span className="w-11 h-11 rounded-xl bg-[#05070c] dark:bg-loud-soft text-loud flex items-center justify-center text-base">
                      <Icon />
                    </span>
                    <span className="font-mono text-[0.8rem] font-semibold text-ink-muted">
                      {item.num}
                    </span>
                  </div>
                  <h3 className="font-display text-[1.35rem] font-medium text-ink-main mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[0.95rem] text-ink-muted leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
