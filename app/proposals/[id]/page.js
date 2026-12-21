"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { formatCurrency, formatDate } from "../../lib/proposal-utils-client";

export default function ProposalViewerPage({ params: paramsPromise }) {
  const params = use(paramsPromise);
  const router = useRouter();
  const [proposal, setProposal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("details");
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [currentInvoice, setCurrentInvoice] = useState(null);

  useEffect(() => {
    if (params.id) {
      fetchProposal();
    }
  }, [params.id]);

  const fetchProposal = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/proposals/${params.id}`);

      if (!response.ok) {
        if (response.status === 404) {
          setError("Proposal not found");
        } else {
          setError("Failed to load proposal");
        }
        setLoading(false);
        return;
      }

      const data = await response.json();
      setProposal(data.data);
      setError("");
    } catch (err) {
      setError("Error loading proposal");
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  const handleGenerateInvoice = async (invoiceType, milestoneId = null) => {
    try {
      setPaymentProcessing(true);
      const response = await fetch("/api/invoices/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          proposalId: proposal.proposal_id,
          invoiceType: invoiceType,
          milestoneId: milestoneId,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate invoice");
      }

      setCurrentInvoice(data.invoice);
      setShowInvoiceModal(true);
    } catch (err) {
      console.error("Invoice generation error:", err);
      alert("Failed to generate invoice: " + err.message);
    } finally {
      setPaymentProcessing(false);
    }
  };

  const downloadInvoicePDF = async () => {
    if (!currentInvoice) return;

    try {
      const html2pdf = (await import("html2pdf.js")).default;

      const element = document.getElementById("invoice-content");
      const opt = {
        margin: 10,
        filename: `Invoice-${currentInvoice.id}.pdf`,
        image: { type: "png", quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { orientation: "portrait", unit: "mm", format: "a4" },
      };

      html2pdf().set(opt).from(element).save();
    } catch (err) {
      console.error("PDF download error:", err);
      alert("Failed to download PDF");
    }
  };

  const handleRazorpayPayment = async (amount, milestoneId = null) => {
    if (proposal.total_amount <= paidMilestonesTotalAmount && !milestoneId) {
      alert("This proposal is already fully paid");
      return;
    }

    if (milestoneId) {
      const milestone = milestones.find((m) => m.id === milestoneId);
      if (milestone?.isPaid) {
        alert("This milestone is already paid");
        return;
      }
    }

    try {
      setPaymentProcessing(true);

      const orderResponse = await fetch("/api/payments/razorpay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: amount,
          currency: "INR",
          proposalId: proposal.proposal_id,
          description: milestoneId
            ? `Payment for Milestone - Proposal ${proposal.proposal_id}`
            : `Payment for Proposal ${proposal.proposal_id}`,
        }),
      });

      if (!orderResponse.ok) {
        throw new Error("Failed to create payment order");
      }

      const orderData = await orderResponse.json();
      const orderId = orderData.order.id;

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: Math.round(amount * 100),
        currency: "INR",
        name: "HS Web Solutions",
        description: `Payment for Proposal ${proposal.proposal_id}`,
        order_id: orderId,
        prefill: {
          name: proposal.client_name,
          email: proposal.client_email,
          contact: proposal.client_phone,
        },
        handler: async (response) => {
          try {
            const verifyResponse = await fetch("/api/payments/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                orderId: orderId,
                paymentId: response.razorpay_payment_id,
                signature: response.razorpay_signature,
                proposalId: proposal.proposal_id,
                milestoneId: milestoneId,
                amount: amount,
              }),
            });

            if (!verifyResponse.ok) {
              throw new Error("Payment verification failed");
            }

            await fetchProposal();
            alert("Payment successful! Thank you.");
            setPaymentProcessing(false);
          } catch (err) {
            console.error("Payment verification error:", err);
            alert("Payment verification failed. Please contact support.");
            setPaymentProcessing(false);
          }
        },
        modal: {
          ondismiss: () => {
            setPaymentProcessing(false);
          },
        },
        theme: {
          color: "#4CAF50",
        },
      };

      if (window.Razorpay) {
        const razorpay = new window.Razorpay(options);
        razorpay.open();
      } else {
        throw new Error("Razorpay failed to load");
      }
    } catch (err) {
      console.error("Payment error:", err);
      alert(err.message || "Payment failed. Please try again.");
      setPaymentProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-main text-ink-main flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center px-6 py-24 text-center">
          <div className="text-3xl mb-3">⏳</div>
          <p className="text-sm text-ink-muted">Loading proposal...</p>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !proposal) {
    return (
      <div className="min-h-screen bg-main text-ink-main flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center px-6 py-24 text-center">
          <div className="text-5xl mb-4">❌</div>
          <h2 className="text-2xl font-bold text-ink-main">
            {error || "Proposal not found"}
          </h2>
          <p className="text-sm text-ink-muted mt-3 max-w-md">
            Please check the proposal ID and try again.
          </p>
          <button
            onClick={() => router.push("/")}
            className="mt-8 px-6 py-2.5 rounded-full bg-loud hover:bg-loud-hover text-loud-ink text-sm font-semibold transition-colors"
          >
            ← Back to Home
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  const milestones = Array.isArray(proposal.milestones)
    ? proposal.milestones
    : [];

  const payments = Array.isArray(proposal.payments) ? proposal.payments : [];
  const totalPaid = payments.reduce((sum, p) => {
    return p.status === "completed" ? sum + parseFloat(p.amount || 0) : sum;
  }, 0);

  const paidMilestonesTotalAmount = milestones.reduce((sum, m) => {
    return m.isPaid ? sum + parseFloat(m.amount || 0) : sum;
  }, 0);

  const dueMilestonesTotalAmount = milestones.reduce((sum, m) => {
    return !m.isPaid ? sum + parseFloat(m.amount || 0) : sum;
  }, 0);

  const paymentPercentage = Math.round(
    (paidMilestonesTotalAmount / proposal.total_amount) * 100
  );

  const paymentStatusLabel = proposal.payment_status
    ? proposal.payment_status.toUpperCase().replace("_", " ")
    : "PENDING";

  const isFullyPaid = proposal.payment_status === "fully_paid";

  return (
    <div className="min-h-screen bg-main text-ink-main flex flex-col">
      <Navbar />
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-line">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
            <button
              onClick={() => router.push("/")}
              className="self-start inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-main-alt hover:bg-accent-2 text-ink-secondary hover:text-ink-main border border-line-strong text-sm font-medium transition-colors"
            >
              ← Back
            </button>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-ink-main font-mono">
                {proposal.proposal_id}
              </h1>
              <p className="text-sm text-ink-muted mt-0.5">
                {proposal.client_name}&apos;s Project
              </p>
            </div>
          </div>
          <div
            className={`self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-wide border ${
              isFullyPaid
                ? "bg-status-ok/15 text-status-ok border-status-ok/30"
                : "bg-loud-soft text-loud border-loud-border"
            }`}
          >
            <span>✓</span>
            {paymentStatusLabel}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-main-alt border border-line overflow-x-auto no-print">
          {["details", "pdf", "payment", "notes"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${
                activeTab === tab
                  ? "bg-loud text-loud-ink font-semibold"
                  : "text-ink-secondary hover:bg-accent-2 hover:text-ink-main"
              }`}
            >
              {tab === "details" && "📋 Details"}
              {tab === "pdf" && "📄 PDF"}
              {tab === "payment" && "💳 Payment"}
              {tab === "notes" && "📝 Notes"}
            </button>
          ))}
        </div>

        {activeTab === "details" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-accent border border-line rounded-2xl p-6 shadow-soft space-y-4">
                <h3 className="text-base font-semibold text-ink-main pb-3 border-b border-line">
                  👤 Client Information
                </h3>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-loud mb-1">
                    Name
                  </div>
                  <div className="text-sm text-ink-main">
                    {proposal.client_name}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-loud mb-1">
                    Email
                  </div>
                  <a
                    href={`mailto:${proposal.client_email}`}
                    className="text-sm text-ink-secondary hover:text-loud hover:underline break-all transition-colors"
                  >
                    {proposal.client_email}
                  </a>
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-loud mb-1">
                    Phone
                  </div>
                  <a
                    href={`tel:${proposal.client_phone}`}
                    className="text-sm text-ink-secondary hover:text-loud hover:underline transition-colors"
                  >
                    {proposal.client_phone}
                  </a>
                </div>
              </div>

              <div className="bg-accent border border-line rounded-2xl p-6 shadow-soft space-y-4">
                <h3 className="text-base font-semibold text-ink-main pb-3 border-b border-line">
                  🏢 Company Information
                </h3>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-loud mb-1">
                    Company
                  </div>
                  <div className="text-sm text-ink-main">
                    {proposal.company_name}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-loud mb-1">
                    Email
                  </div>
                  <a
                    href={`mailto:${proposal.company_email}`}
                    className="text-sm text-ink-secondary hover:text-loud hover:underline break-all transition-colors"
                  >
                    {proposal.company_email}
                  </a>
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-loud mb-1">
                    Phone
                  </div>
                  <a
                    href={`tel:${proposal.company_phone}`}
                    className="text-sm text-ink-secondary hover:text-loud hover:underline transition-colors"
                  >
                    {proposal.company_phone}
                  </a>
                </div>
                {proposal.old_website_url && (
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wide text-loud mb-1">
                      Old Website
                    </div>
                    <a
                      href={proposal.old_website_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-loud hover:underline"
                    >
                      View Website
                    </a>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-accent border border-line rounded-2xl p-6 sm:p-8 shadow-soft space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-5 border-b border-line">
                <span className="text-base font-semibold text-ink-secondary">
                  Total Project Amount
                </span>
                <span className="text-3xl font-bold text-loud">
                  {formatCurrency(proposal.total_amount)}
                </span>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm font-medium text-ink-secondary">
                  <span>Payment Progress</span>
                  <span className="text-ink-main font-semibold">
                    {paymentPercentage}%
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-recessed border border-line overflow-hidden">
                  <div
                    className="h-full rounded-full bg-loud transition-all duration-300"
                    style={{ width: `${paymentPercentage}%` }}
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-ink-muted">
                  <span>
                    ✓ Paid:{" "}
                    <strong className="text-status-ok">
                      {formatCurrency(paidMilestonesTotalAmount)}
                    </strong>
                  </span>
                  <span>
                    ⏳ Due:{" "}
                    <strong className="text-loud">
                      {formatCurrency(dueMilestonesTotalAmount)}
                    </strong>
                  </span>
                </div>
              </div>

              <div className="pt-2 space-y-4">
                <h3 className="text-base font-semibold text-ink-main">
                  📊 Milestones
                </h3>
                <div className="space-y-3">
                  {milestones.map((milestone, idx) => (
                    <div
                      key={idx}
                      className={`rounded-xl p-5 border transition-colors ${
                        milestone.isPaid
                          ? "bg-status-ok/10 border-status-ok/30"
                          : "bg-main-alt border-line"
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="space-y-1">
                          <div className="text-base font-semibold text-ink-main">
                            {milestone.name}
                          </div>
                          {milestone.description && (
                            <p className="text-sm text-ink-secondary leading-relaxed">
                              {milestone.description}
                            </p>
                          )}
                          {milestone.dueDate && (
                            <p className="text-xs text-ink-muted pt-1">
                              Due: {formatDate(milestone.dueDate)}
                            </p>
                          )}
                        </div>
                        <div className="sm:text-right flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                          <div className="text-lg font-bold text-ink-main">
                            {formatCurrency(milestone.amount)}
                          </div>
                          <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${
                              milestone.isPaid
                                ? "bg-status-ok/15 text-status-ok border-status-ok/30"
                                : "bg-loud-soft text-loud border-loud-border"
                            }`}
                          >
                            {milestone.isPaid ? "✓ Paid" : "⏳ Pending"}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-accent border border-line rounded-2xl p-6 shadow-soft space-y-3">
              <h3 className="text-base font-semibold text-ink-main pb-3 border-b border-line">
                📋 Payment Policies
              </h3>
              <div className="text-sm text-ink-secondary leading-relaxed whitespace-pre-wrap break-words">
                {proposal.payment_policies}
              </div>
            </div>
          </div>
        )}

        {activeTab === "pdf" && (
          <div className="bg-accent border border-line rounded-2xl p-6 shadow-soft space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-line">
              <h3 className="text-base font-semibold text-ink-main">
                📄 Proposal Document
              </h3>
              {proposal.pdf_google_drive_link && (
                <a
                  href={proposal.pdf_google_drive_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="self-start sm:self-auto inline-flex items-center gap-2 px-5 py-2 rounded-full bg-loud hover:bg-loud-hover text-loud-ink text-sm font-semibold transition-colors"
                >
                  📥 Download PDF
                </a>
              )}
            </div>
            {proposal.pdf_google_drive_link ? (
              <iframe
                src={`https://drive.google.com/file/d/${extractGoogleDriveFileId(
                  proposal.pdf_google_drive_link
                )}/preview`}
                className="w-full h-[360px] sm:h-[520px] md:h-[640px] rounded-xl border border-line bg-recessed"
                title="Proposal PDF"
                allow="fullscreen"
              />
            ) : (
              <div className="py-12 text-center text-sm text-ink-muted bg-main-alt rounded-xl border border-line">
                PDF not available
              </div>
            )}
          </div>
        )}

        {activeTab === "payment" && (
          <div className="space-y-6">
            <div className="bg-accent border border-loud-border rounded-2xl p-6 sm:p-8 shadow-soft space-y-4">
              <h3 className="text-lg font-semibold text-ink-main pb-3 border-b border-line">
                💳 Payment Status
              </h3>
              <div className="divide-y divide-line">
                <div className="flex items-center justify-between py-3 text-sm">
                  <span className="text-ink-muted">Overall Status</span>
                  <span className="font-semibold text-loud">
                    {paymentStatusLabel}
                  </span>
                </div>
                <div className="flex items-center justify-between py-3 text-sm">
                  <span className="text-ink-muted">Amount Paid</span>
                  <span className="font-semibold text-status-ok">
                    {formatCurrency(paidMilestonesTotalAmount)}
                  </span>
                </div>
                <div className="flex items-center justify-between py-3 text-sm">
                  <span className="text-ink-muted">Amount Due</span>
                  <span className="font-semibold text-ink-main">
                    {formatCurrency(dueMilestonesTotalAmount)}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-3 text-sm">
                  <span className="text-ink-muted">Total Project Value</span>
                  <span className="text-base font-bold text-ink-main">
                    {formatCurrency(proposal.total_amount)}
                  </span>
                </div>
              </div>
            </div>

            {dueMilestonesTotalAmount > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-accent border border-line hover:border-loud-border rounded-2xl p-6 text-center transition-colors">
                  <div className="text-3xl mb-2">💳</div>
                  <div className="text-base font-semibold text-ink-main">
                    Razorpay
                  </div>
                  <div className="text-xs text-ink-muted mt-1">
                    Secure online payment
                  </div>
                </div>
                <div className="bg-accent border border-line hover:border-loud-border rounded-2xl p-6 text-center transition-colors">
                  <div className="text-3xl mb-2">🏦</div>
                  <div className="text-base font-semibold text-ink-main">
                    Bank Transfer
                  </div>
                  <div className="text-xs text-ink-muted mt-1">
                    Direct bank payment
                  </div>
                </div>
              </div>
            )}

            <button
              className="w-full py-3.5 px-6 rounded-full bg-loud hover:bg-loud-hover text-loud-ink text-base font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed no-print"
              disabled={dueMilestonesTotalAmount <= 0 || paymentProcessing}
              onClick={() => handleRazorpayPayment(dueMilestonesTotalAmount)}
            >
              {paymentProcessing
                ? "Processing..."
                : dueMilestonesTotalAmount <= 0
                ? "✓ Fully Paid"
                : `Pay ₹${Math.round(dueMilestonesTotalAmount)}`}
            </button>

            <div className="bg-accent border border-line rounded-2xl p-6 shadow-soft space-y-4">
              <h3 className="text-base font-semibold text-ink-main pb-3 border-b border-line">
                📊 Milestone Payments
              </h3>
              <div className="space-y-3">
                {milestones.map((milestone, idx) => (
                  <div
                    key={idx}
                    className={`rounded-xl p-5 border transition-colors ${
                      milestone.isPaid
                        ? "bg-status-ok/10 border-status-ok/30"
                        : "bg-main-alt border-line"
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <div className="text-base font-semibold text-ink-main">
                          {milestone.name}
                        </div>
                        {milestone.dueDate && (
                          <p className="text-xs text-ink-muted mt-1">
                            Due: {formatDate(milestone.dueDate)}
                          </p>
                        )}
                      </div>
                      <div className="sm:text-right flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                        <div className="text-lg font-bold text-ink-main">
                          {formatCurrency(milestone.amount)}
                        </div>
                        {milestone.isPaid ? (
                          <div>
                            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-status-ok/15 text-status-ok border border-status-ok/30 text-xs font-semibold">
                              ✓ Paid
                            </span>
                            <p className="text-xs text-ink-muted mt-1">
                              {formatDate(milestone.paymentDate)}
                            </p>
                          </div>
                        ) : (
                          <button
                            className="px-4 py-1.5 rounded-full bg-loud hover:bg-loud-hover text-loud-ink text-xs font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed no-print"
                            onClick={() =>
                              handleRazorpayPayment(
                                milestone.amount,
                                milestone.id
                              )
                            }
                            disabled={paymentProcessing || milestone.isPaid}
                          >
                            {paymentProcessing ? "Processing..." : "Pay Now"}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {proposal.payments && proposal.payments.length > 0 && (
              <div className="bg-accent border border-line rounded-2xl p-6 shadow-soft space-y-4">
                <h3 className="text-base font-semibold text-ink-main pb-3 border-b border-line">
                  📜 Payment History
                </h3>
                <div className="space-y-3">
                  {proposal.payments.map((payment, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between gap-4 p-4 rounded-xl bg-main-alt border border-line border-l-4 border-l-loud"
                    >
                      <div>
                        <div className="text-sm font-semibold text-ink-main">
                          {payment.payment_type === "milestone"
                            ? "Milestone Payment"
                            : "Full Payment"}
                        </div>
                        <div className="text-xs text-ink-muted mt-0.5">
                          {formatDate(payment.payment_date)}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-base font-bold text-loud">
                          {formatCurrency(payment.amount)}
                        </div>
                        <div className="text-xs text-ink-muted mt-0.5">
                          {payment.payment_method === "razorpay"
                            ? "🔐 Razorpay"
                            : payment.payment_method}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {(!proposal.payments || proposal.payments.length === 0) &&
              paidMilestonesTotalAmount === 0 && (
                <div className="bg-accent border border-line rounded-2xl p-8 text-center text-sm text-ink-muted">
                  No payments recorded yet
                </div>
              )}

            {paidMilestonesTotalAmount > 0 && (
              <div className="bg-accent border border-line rounded-2xl p-6 shadow-soft space-y-4 no-print">
                <h3 className="text-base font-semibold text-ink-main">
                  📄 Generate Invoices
                </h3>
                <div className="flex flex-wrap gap-3">
                  {milestones
                    .filter((m) => m.isPaid)
                    .map((milestone, idx) => (
                      <button
                        key={idx}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-main-alt hover:bg-accent-2 text-ink-main border border-line-strong text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                        onClick={() =>
                          handleGenerateInvoice("milestone", milestone.id)
                        }
                        disabled={paymentProcessing}
                      >
                        {paymentProcessing ? (
                          "Generating..."
                        ) : (
                          <>
                            📥 Invoice -{" "}
                            {milestone.title ||
                              milestone.name ||
                              `Milestone ${idx + 1}`}
                          </>
                        )}
                      </button>
                    ))}

                  {paidMilestonesTotalAmount === proposal.total_amount && (
                    <button
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-loud hover:bg-loud-hover text-loud-ink text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                      onClick={() => handleGenerateInvoice("full")}
                      disabled={paymentProcessing}
                    >
                      {paymentProcessing
                        ? "Generating..."
                        : "📥 Full Project Invoice"}
                    </button>
                  )}
                </div>
                <p className="text-xs text-ink-muted">
                  💡 Click any button above to generate and download invoice
                  PDFs
                </p>
              </div>
            )}
          </div>
        )}

        {activeTab === "notes" && (
          <div className="bg-accent border border-line rounded-2xl p-6 shadow-soft space-y-3">
            <h3 className="text-base font-semibold text-ink-main pb-3 border-b border-line">
              📝 Additional Notes
            </h3>
            <div className="text-sm text-ink-secondary leading-relaxed whitespace-pre-wrap break-words">
              {proposal.notes || "No additional notes"}
            </div>
          </div>
        )}

        <div className="bg-main-alt border border-line rounded-2xl p-6 sm:p-8 shadow-soft space-y-5">
          <h3 className="text-lg font-semibold text-ink-main">🤝 Need Help?</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="flex items-start gap-3">
              <div className="text-2xl shrink-0">📧</div>
              <div className="min-w-0">
                <div className="text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1">
                  Email Us
                </div>
                <a
                  href="mailto:contact@hswebsolutions.com"
                  className="text-sm font-medium text-ink-main hover:text-loud break-all transition-colors"
                >
                  contact@hswebsolutions.com
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="text-2xl shrink-0">📞</div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1">
                  Call Us
                </div>
                <a
                  href="tel:+919942868093"
                  className="text-sm font-medium text-ink-main hover:text-loud transition-colors"
                >
                  +91 9942 868093
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="text-2xl shrink-0">⏰</div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1">
                  Hours
                </div>
                <div className="text-sm font-medium text-ink-main">
                  Mon-Fri, 10am-6pm IST
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {showInvoiceModal && currentInvoice && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setShowInvoiceModal(false)}
        >
          <div
            className="w-full max-w-4xl max-h-[90vh] bg-accent border border-line rounded-2xl shadow-elev flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-line bg-main-alt no-print">
              <h2 className="text-lg font-semibold text-ink-main">
                📄 Invoice
              </h2>
              <button
                onClick={() => setShowInvoiceModal(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-ink-muted hover:text-ink-main hover:bg-accent-2 transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="overflow-y-auto flex-1 bg-white">
              <div
                id="invoice-content"
                style={{
                  padding: "2rem",
                  backgroundColor: "#ffffff",
                  color: "#0f172a",
                }}
              >
                {!currentInvoice ? (
                  <div
                    style={{
                      textAlign: "center",
                      padding: "2rem",
                      color: "#64748b",
                    }}
                  >
                    Loading invoice...
                  </div>
                ) : (
                  <>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        marginBottom: "2rem",
                        paddingBottom: "1rem",
                        borderBottom: "2px solid #e2e8f0",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "1rem",
                        }}
                      >
                        <div
                          style={{
                            fontSize: "1.75rem",
                            fontWeight: "700",
                            color: "#0f172a",
                            backgroundColor: "#fef3c7",
                            border: "1px solid #f59e0b",
                            padding: "0.65rem 0.95rem",
                            borderRadius: "10px",
                          }}
                        >
                          HS
                        </div>
                        <div>
                          <div
                            style={{
                              fontSize: "1.5rem",
                              fontWeight: "700",
                              color: "#0f172a",
                              marginBottom: "0.2rem",
                            }}
                          >
                            HS Web Solutions
                          </div>
                          <p
                            style={{
                              margin: "0",
                              fontSize: "0.85rem",
                              color: "#475569",
                            }}
                          >
                            Professional Web Solutions
                          </p>
                        </div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <h1
                          style={{
                            margin: "0",
                            color: "#0f172a",
                            fontSize: "2rem",
                            fontWeight: "700",
                            letterSpacing: "0.02em",
                          }}
                        >
                          INVOICE
                        </h1>
                      </div>
                    </div>

                    <div
                      style={{
                        marginBottom: "2rem",
                        padding: "1rem",
                        backgroundColor: "#f8fafc",
                        borderRadius: "8px",
                        border: "1px solid #e2e8f0",
                      }}
                    >
                      <p
                        style={{
                          margin: "0.25rem 0",
                          fontSize: "0.9rem",
                          color: "#0f172a",
                        }}
                      >
                        Invoice ID:{" "}
                        <strong>{currentInvoice?.id || "N/A"}</strong>
                      </p>
                      <p
                        style={{
                          margin: "0.25rem 0",
                          fontSize: "0.9rem",
                          color: "#0f172a",
                        }}
                      >
                        Proposal ID:{" "}
                        <strong>
                          {currentInvoice?.proposal?.proposal_id || "N/A"}
                        </strong>
                      </p>
                      <p
                        style={{
                          margin: "0.25rem 0",
                          fontSize: "0.9rem",
                          color: "#0f172a",
                        }}
                      >
                        Generated: <strong>{formatDate(new Date())}</strong>
                      </p>
                      <p
                        style={{
                          margin: "0.25rem 0",
                          fontSize: "0.9rem",
                          color: "#0f172a",
                        }}
                      >
                        Type:{" "}
                        <strong>
                          {currentInvoice?.invoiceType === "milestone"
                            ? "Milestone Invoice"
                            : "Full Project Invoice"}
                        </strong>
                      </p>
                    </div>

                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "2rem",
                        marginBottom: "2rem",
                      }}
                    >
                      <div>
                        <h3
                          style={{
                            fontSize: "0.8rem",
                            fontWeight: "700",
                            marginBottom: "0.75rem",
                            textTransform: "uppercase",
                            color: "#475569",
                            letterSpacing: "0.5px",
                          }}
                        >
                          Bill To
                        </h3>
                        <p
                          style={{
                            margin: "0.25rem 0",
                            fontSize: "1rem",
                            color: "#0f172a",
                            fontWeight: "600",
                          }}
                        >
                          {currentInvoice.proposal.client_name}
                        </p>
                        <p
                          style={{
                            margin: "0.25rem 0",
                            fontSize: "0.9rem",
                            color: "#334155",
                          }}
                        >
                          {currentInvoice.proposal.client_email}
                        </p>
                        {currentInvoice.proposal.company_name && (
                          <p
                            style={{
                              margin: "0.25rem 0",
                              fontSize: "0.9rem",
                              color: "#334155",
                            }}
                          >
                            {currentInvoice.proposal.company_name}
                          </p>
                        )}
                      </div>

                      <div>
                        <h3
                          style={{
                            fontSize: "0.8rem",
                            fontWeight: "700",
                            marginBottom: "0.75rem",
                            textTransform: "uppercase",
                            color: "#475569",
                            letterSpacing: "0.5px",
                          }}
                        >
                          Invoice Details
                        </h3>
                        <p
                          style={{
                            margin: "0.25rem 0",
                            fontSize: "0.9rem",
                            color: "#334155",
                          }}
                        >
                          Proposal ID:{" "}
                          <strong style={{ color: "#0f172a" }}>
                            {currentInvoice.proposal.proposal_id}
                          </strong>
                        </p>
                        <p
                          style={{
                            margin: "0.25rem 0",
                            fontSize: "0.9rem",
                            color: "#334155",
                          }}
                        >
                          Invoice Type:{" "}
                          <strong style={{ color: "#0f172a" }}>
                            {currentInvoice.invoiceType === "milestone"
                              ? "Milestone"
                              : "Full Project"}
                          </strong>
                        </p>
                        {currentInvoice.payment?.razorpay_payment_id && (
                          <p
                            style={{
                              margin: "0.25rem 0",
                              fontSize: "0.9rem",
                              color: "#334155",
                            }}
                          >
                            Payment ID:{" "}
                            <strong style={{ color: "#0f172a" }}>
                              {currentInvoice.payment.razorpay_payment_id}
                            </strong>
                          </p>
                        )}
                      </div>
                    </div>

                    <div style={{ marginBottom: "2rem" }}>
                      <h3
                        style={{
                          fontSize: "0.8rem",
                          fontWeight: "700",
                          marginBottom: "0.75rem",
                          textTransform: "uppercase",
                          color: "#475569",
                          letterSpacing: "0.5px",
                        }}
                      >
                        Project Milestones
                      </h3>
                      <table
                        style={{ width: "100%", borderCollapse: "collapse" }}
                      >
                        <thead>
                          <tr
                            style={{
                              backgroundColor: "#f1f5f9",
                              borderBottom: "2px solid #cbd5e1",
                            }}
                          >
                            <th
                              style={{
                                padding: "0.75rem",
                                textAlign: "left",
                                fontWeight: "700",
                                color: "#0f172a",
                              }}
                            >
                              Description
                            </th>
                            <th
                              style={{
                                padding: "0.75rem",
                                textAlign: "right",
                                fontWeight: "700",
                                color: "#0f172a",
                              }}
                            >
                              Amount
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {currentInvoice.milestones &&
                            currentInvoice.milestones.map((milestone, idx) => (
                              <tr
                                key={idx}
                                style={{ borderBottom: "1px solid #e2e8f0" }}
                              >
                                <td style={{ padding: "0.75rem" }}>
                                  <div
                                    style={{
                                      fontWeight: "600",
                                      color: "#0f172a",
                                    }}
                                  >
                                    {milestone.title ||
                                      milestone.name ||
                                      `Milestone ${idx + 1}`}
                                  </div>
                                  {milestone.description && (
                                    <div
                                      style={{
                                        fontSize: "0.85rem",
                                        color: "#475569",
                                        marginTop: "0.25rem",
                                      }}
                                    >
                                      {milestone.description}
                                    </div>
                                  )}
                                </td>
                                <td
                                  style={{
                                    padding: "0.75rem",
                                    textAlign: "right",
                                    fontWeight: "600",
                                    color: "#0f172a",
                                  }}
                                >
                                  {formatCurrency(milestone.amount)}
                                </td>
                              </tr>
                            ))}
                        </tbody>
                      </table>
                    </div>

                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr 1fr",
                        gap: "1rem",
                        marginBottom: "2rem",
                        textAlign: "center",
                      }}
                    >
                      <div
                        style={{
                          padding: "1rem",
                          backgroundColor: "#f0fdf4",
                          borderRadius: "8px",
                          border: "1px solid #bbf7d0",
                        }}
                      >
                        <p
                          style={{
                            margin: "0",
                            fontSize: "0.75rem",
                            color: "#334155",
                            textTransform: "uppercase",
                            fontWeight: "600",
                          }}
                        >
                          Amount Paid
                        </p>
                        <p
                          style={{
                            margin: "0.5rem 0 0 0",
                            fontSize: "1.2rem",
                            fontWeight: "700",
                            color: "#15803d",
                          }}
                        >
                          {formatCurrency(currentInvoice.financial.amount_paid)}
                        </p>
                      </div>

                      <div
                        style={{
                          padding: "1rem",
                          backgroundColor: "#fffbeb",
                          borderRadius: "8px",
                          border: "1px solid #fde68a",
                        }}
                      >
                        <p
                          style={{
                            margin: "0",
                            fontSize: "0.75rem",
                            color: "#334155",
                            textTransform: "uppercase",
                            fontWeight: "600",
                          }}
                        >
                          Amount Due
                        </p>
                        <p
                          style={{
                            margin: "0.5rem 0 0 0",
                            fontSize: "1.2rem",
                            fontWeight: "700",
                            color: "#b45309",
                          }}
                        >
                          {formatCurrency(currentInvoice.financial.amount_due)}
                        </p>
                      </div>

                      <div
                        style={{
                          padding: "1rem",
                          backgroundColor: "#f8fafc",
                          borderRadius: "8px",
                          border: "1px solid #cbd5e1",
                        }}
                      >
                        <p
                          style={{
                            margin: "0",
                            fontSize: "0.75rem",
                            color: "#334155",
                            textTransform: "uppercase",
                            fontWeight: "600",
                          }}
                        >
                          Total Value
                        </p>
                        <p
                          style={{
                            margin: "0.5rem 0 0 0",
                            fontSize: "1.2rem",
                            fontWeight: "700",
                            color: "#0f172a",
                          }}
                        >
                          {formatCurrency(
                            currentInvoice.financial.total_amount
                          )}
                        </p>
                      </div>
                    </div>

                    {currentInvoice.payment && (
                      <div
                        style={{
                          marginBottom: "2rem",
                          padding: "1rem",
                          backgroundColor: "#f8fafc",
                          borderRadius: "8px",
                          border: "1px solid #e2e8f0",
                        }}
                      >
                        <h3
                          style={{
                            margin: "0 0 0.5rem 0",
                            fontSize: "0.85rem",
                            fontWeight: "700",
                            color: "#0f172a",
                            textTransform: "uppercase",
                          }}
                        >
                          Payment Status
                        </h3>
                        <p
                          style={{
                            margin: "0.25rem 0",
                            fontSize: "0.9rem",
                            color: "#0f172a",
                          }}
                        >
                          Status:{" "}
                          <strong>
                            {currentInvoice.payment?.status?.toUpperCase() ||
                              "COMPLETED"}
                          </strong>
                        </p>
                        <p
                          style={{
                            margin: "0.25rem 0",
                            fontSize: "0.9rem",
                            color: "#0f172a",
                          }}
                        >
                          Payment Method:{" "}
                          <strong>
                            {currentInvoice.payment?.payment_method || "Online"}
                          </strong>
                        </p>
                        <p
                          style={{
                            margin: "0.25rem 0",
                            fontSize: "0.9rem",
                            color: "#0f172a",
                          }}
                        >
                          Payment Date:{" "}
                          <strong>
                            {formatDate(currentInvoice.payment?.payment_date)}
                          </strong>
                        </p>
                      </div>
                    )}

                    <div
                      style={{
                        marginTop: "2.5rem",
                        paddingTop: "1rem",
                        borderTop: "1px solid #e2e8f0",
                        textAlign: "center",
                        color: "#0f172a",
                        fontSize: "0.85rem",
                      }}
                    >
                      <p
                        style={{
                          margin: "0.4rem 0",
                          color: "#0f172a",
                          fontWeight: "600",
                        }}
                      >
                        Thank you for your business!
                      </p>
                      <p style={{ margin: "0.4rem 0", color: "#475569" }}>
                        For any questions, contact us at
                        contact@hswebsolutions.com
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="flex flex-wrap justify-end gap-3 px-6 py-4 border-t border-line bg-main-alt no-print">
              <button
                onClick={downloadInvoicePDF}
                className="px-6 py-2 rounded-full bg-loud hover:bg-loud-hover text-loud-ink text-sm font-semibold transition-colors"
              >
                📥 Download as PDF
              </button>
              <button
                onClick={() => setShowInvoiceModal(false)}
                className="px-6 py-2 rounded-full bg-accent hover:bg-accent-2 text-ink-main border border-line-strong text-sm font-medium transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      <Footer />
    </div>
  );
}

function extractGoogleDriveFileId(url) {
  if (!url) return "";
  const match = url.match(/\/d\/(.*?)(\/|$)/);
  return match ? match[1] : "";
}
