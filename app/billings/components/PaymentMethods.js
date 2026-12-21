"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FaArrowRight, FaBuilding, FaPaypal, FaCheck, FaCopy } from "react-icons/fa";
import HydrateCard from "../../components/HydrateCard";

const razorpayFeatures = [
  "UPI, credit & debit cards, and netbanking",
  "Wallets and international transactions",
  "Instant verified settlement receipt",
];

const bankRows = [
  { label: "Bank Name", value: "Kotak Mahindra Bank", mono: false, accent: false, copyable: false },
  { label: "Account Holder", value: "Himadri Shekhar Goswami", mono: false, accent: false, copyable: false },
  { label: "Account No.", value: "6056153103", mono: true, accent: false, copyable: true },
  { label: "IFSC Code", value: "KKBK0005703", mono: true, accent: true, copyable: true },
  { label: "Home Branch", value: "JAMSHEDPUR - SAKCHI", mono: false, accent: false, copyable: false },
  { label: "UPI ID", value: "9942868093@kotakbank", mono: true, accent: true, copyable: true },
];

export default function PaymentMethods() {
  const [copiedKey, setCopiedKey] = useState("");

  const handleCopy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(label);
      setTimeout(() => {
        setCopiedKey((prev) => (prev === label ? "" : prev));
      }, 1800);
    } catch {
      setCopiedKey("");
    }
  };

  return (
    <section
      id="payment-methods"
      className="w-full bg-main text-ink-main border-b border-line py-20 lg:py-32"
    >
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-[24%_1fr] gap-8 lg:gap-16 mb-14">
          <p className="text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink-muted">
            02 / Payment Channels
          </p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-[clamp(2.4rem,4.6vw,4.2rem)] font-medium leading-[1.06] tracking-[-0.032em] text-ink-main max-w-[18ch] mb-5">
              Accepted <span className="text-loud">payment methods</span>.
            </h2>
            <p className="text-[1.04rem] lg:text-[1.12rem] text-ink-muted leading-relaxed max-w-[58ch]">
              Use Razorpay for instant verified checkout or direct bank and UPI transfer for domestic and international invoices.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.18fr_1.28fr_0.78fr] gap-6 items-stretch">
          <HydrateCard variant="peel" index={0} delayStep={0.1} className="rounded-2xl overflow-hidden">
            <article className="h-full flex flex-col justify-between rounded-2xl bg-[#05070c] text-white border border-white/10 p-8 sm:p-10 lg:p-12 shadow-elev">
            <div>
              <div className="flex items-center justify-between mb-8">
                <span className="font-mono text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-[#00BF63]">
                  01 / Recommended
                </span>
                <span className="w-12 h-12 rounded-xl bg-[#00BF63]/15 border border-[#00BF63]/40 text-[#00BF63] font-display text-2xl font-semibold flex items-center justify-center">
                  ₹
                </span>
              </div>

              <h3 className="font-display text-[2.1rem] sm:text-[2.6rem] font-medium leading-tight text-white mb-4">
                Razorpay
              </h3>
              <p className="text-[1rem] text-white/75 leading-relaxed mb-8 max-w-[42ch]">
                Fast, verified online payments supporting UPI, cards, netbanking, wallets, and international transactions.
              </p>

              <ul className="space-y-3 mb-10 pt-6 border-t border-white/12">
                {razorpayFeatures.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[0.94rem] text-white/85">
                    <FaCheck className="text-[#00BF63] text-[0.72rem] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="https://razorpay.me/@himadrishekhargoswami"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 w-full py-4 px-6 rounded-full bg-[#00BF63] hover:bg-loud-hover text-[#041009] text-[0.95rem] font-semibold transition-colors no-underline"
            >
              <span>Open Razorpay Payment Link</span>
              <FaArrowRight className="text-xs" />
            </a>
            </article>
          </HydrateCard>

          <HydrateCard variant="vault" index={1} delayStep={0.1} className="rounded-2xl overflow-hidden">
            <article className="h-full flex flex-col justify-between rounded-2xl bg-white dark:bg-accent border border-line-strong p-8 sm:p-10 lg:p-12 shadow-soft">
            <div>
              <div className="flex items-center justify-between mb-8">
                <span className="font-mono text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                  02 / Direct Wire &amp; UPI
                </span>
                <span className="w-12 h-12 rounded-xl bg-main-alt border border-line text-ink-main flex items-center justify-center text-lg">
                  <FaBuilding />
                </span>
              </div>

              <h3 className="font-display text-[2.1rem] sm:text-[2.4rem] font-medium leading-tight text-ink-main mb-3">
                Bank Transfer
              </h3>
              <p className="text-[0.95rem] text-ink-muted leading-relaxed mb-8">
                NEFT, IMPS, RTGS, and direct UPI transfers settle straight into our verified Kotak Mahindra Bank account.
              </p>
            </div>

            <dl className="flex flex-col divide-y divide-line border-t border-b border-line">
              {bankRows.map((row) => {
                const isCopied = copiedKey === row.label;
                return (
                  <div
                    key={row.label}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-4 py-3.5"
                  >
                    <dt className="text-[0.76rem] font-mono uppercase tracking-[0.1em] text-ink-muted shrink-0">
                      {row.label}
                    </dt>
                    <dd className="flex items-center sm:justify-end gap-2.5">
                      <span
                        className={`text-[0.93rem] sm:text-right break-all sm:break-normal ${
                          row.mono ? "font-mono tracking-[0.03em] font-semibold" : "font-medium"
                        } ${row.accent ? "text-[#00BF63]" : "text-ink-main"}`}
                      >
                        {row.value}
                      </span>
                      {row.copyable && (
                        <button
                          type="button"
                          onClick={() => handleCopy(row.label, row.value)}
                          aria-label={`Copy ${row.label}`}
                          className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[0.68rem] font-mono uppercase tracking-[0.06em] transition-colors shrink-0 ${
                            isCopied
                              ? "border-[#00BF63] bg-[#00BF63]/10 text-[#00BF63]"
                              : "border-line text-ink-muted hover:border-line-strong hover:text-ink-main"
                          }`}
                        >
                          {isCopied ? (
                            <>
                              <FaCheck className="text-[0.62rem]" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <FaCopy className="text-[0.66rem]" />
                          )}
                        </button>
                      )}
                    </dd>
                  </div>
                );
              })}
            </dl>
            </article>
          </HydrateCard>

          <HydrateCard variant="flip3d" index={2} delayStep={0.1} className="rounded-2xl overflow-hidden">
            <article className="h-full flex flex-col justify-between rounded-2xl bg-main-alt border border-line p-8 sm:p-10 opacity-85">
            <div>
              <div className="flex items-center justify-between mb-8">
                <span className="font-mono text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                  03 / Unavailable
                </span>
                <span className="w-12 h-12 rounded-xl bg-main border border-line text-ink-muted flex items-center justify-center text-lg">
                  <FaPaypal />
                </span>
              </div>

              <h3 className="font-display text-[1.9rem] sm:text-[2.1rem] font-medium leading-tight text-ink-main mb-4">
                PayPal
              </h3>
              <p className="text-[0.96rem] text-ink-muted leading-relaxed">
                PayPal payments are temporarily unavailable. Please complete billing using Razorpay or direct bank transfer.
              </p>
            </div>

            <div className="pt-6 mt-10 border-t border-line">
              <p className="text-[0.8rem] font-mono uppercase tracking-[0.1em] text-ink-muted">
                Status: Temporarily Paused
              </p>
            </div>
            </article>
          </HydrateCard>
        </div>
      </div>
    </section>
  );
}
