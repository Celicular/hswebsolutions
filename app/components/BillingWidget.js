"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaArrowRight, FaCheckCircle, FaExclamationTriangle } from "react-icons/fa";

export default function BillingWidget() {
  const [proposalId, setProposalId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const router = useRouter();

  const handleSearch = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!proposalId.trim()) {
      setError("Please enter a valid Proposal ID");
      return;
    }

    setLoading(true);

    try {
      const id = proposalId.toUpperCase().trim();

      if (!/^PROP\d{4}$/.test(id)) {
        setError("Invalid Proposal ID format. Example: PROP0001");
        setLoading(false);
        return;
      }

      const response = await fetch(`/api/proposals/${id}`);

      if (!response.ok) {
        if (response.status === 404) {
          setError("Proposal not found. Please check the ID and try again.");
        } else {
          setError("Unable to find proposal. Please try again later.");
        }
        setLoading(false);
        return;
      }

      setSuccess(`Proposal ${id} found! Redirecting...`);
      setTimeout(() => {
        router.push(`/proposals/${id}`);
      }, 500);
    } catch (err) {
      setError("An error occurred. Please try again.");
      console.error("Error searching proposal:", err);
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto my-12 max-w-[600px] rounded-2xl border border-line bg-accent px-6 py-8 shadow-soft sm:my-16 sm:px-10 sm:py-12">
      <div className="text-center">
        <h2 className="mb-3 text-2xl font-bold tracking-tight text-ink-main sm:text-[1.8rem]">
          Track Your Proposal
        </h2>

        <p className="mb-6 text-[0.95rem] leading-relaxed text-ink-muted sm:text-base">
          Already have a Proposal ID? Enter it below to view details &amp; manage payments.
        </p>

        <form onSubmit={handleSearch}>
          <div className="mb-5 flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              className="w-full flex-1 rounded-xl border border-line-strong bg-recessed px-4 py-3 text-base font-medium text-ink-main placeholder:text-ink-muted focus:border-loud focus:outline-none disabled:opacity-60"
              placeholder="Enter Proposal ID (e.g., PROP0001)"
              value={proposalId}
              onChange={(e) => setProposalId(e.target.value)}
              disabled={loading}
              maxLength="8"
            />
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-loud px-7 py-3 text-base font-semibold text-loud-ink transition-colors hover:bg-loud-hover disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-loud-ink/30 border-t-loud-ink" />
                  <span>Searching...</span>
                </>
              ) : (
                <>
                  <span>Search</span>
                  <FaArrowRight className="text-xs" />
                </>
              )}
            </button>
          </div>
        </form>

        <p className="mb-3 text-sm leading-relaxed text-ink-muted">
          Your proposal ID is in your email from us or in your confirmation message.
        </p>

        <p className="text-[0.84rem] text-ink-muted">
          <strong className="mr-1 font-semibold text-ink-secondary">Need help?</strong>
          Check your email for the proposal link, or contact us if you can&apos;t find it.
        </p>

        {error && (
          <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-status-err bg-status-err-bg px-4 py-3 text-left text-sm text-status-err">
            <FaExclamationTriangle className="shrink-0 text-sm" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-status-ok/30 bg-status-ok/10 px-4 py-3 text-left text-sm text-status-ok">
            <FaCheckCircle className="shrink-0 text-sm" />
            <span>{success}</span>
          </div>
        )}
      </div>
    </div>
  );
}
