"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ProposalsListView() {
  const router = useRouter();
  const [proposals, setProposals] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("created");
  const [invoices, setInvoices] = useState([]);
  const [showInvoicesModal, setShowInvoicesModal] = useState(false);
  const [selectedProposalForInvoices, setSelectedProposalForInvoices] =
    useState(null);

  useEffect(() => {
    fetchProposals();
  }, [page, searchTerm, statusFilter, sortBy]);

  const fetchInvoices = async (proposalId) => {
    try {
      const response = await fetch(`/api/admin/invoices/${proposalId}`);
      const data = await response.json();

      if (response.ok) {
        setInvoices(data.data || []);
        setShowInvoicesModal(true);
      } else {
        alert("Failed to fetch invoices");
      }
    } catch (err) {
      console.error("Error fetching invoices:", err);
      alert("Failed to load invoices");
    }
  };

  const handleViewInvoices = (proposal) => {
    setSelectedProposalForInvoices(proposal);
    fetchInvoices(proposal.proposal_id);
  };

  const fetchProposals = async () => {
    setIsLoading(true);
    setError("");

    try {
      const params = new URLSearchParams({
        page: page.toString(),
        status: statusFilter !== "all" ? statusFilter : "",
        search: searchTerm,
        sort: sortBy,
      });

      const response = await fetch(`/api/admin/proposals?${params}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch proposals");
      }

      setProposals(data.data || []);
      setTotalPages(data.pagination?.pages || 1);
    } catch (err) {
      console.error("Error fetching proposals:", err);
      setError(err.message || "Failed to load proposals");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this proposal?")) return;

    try {
      const response = await fetch(`/api/admin/proposals/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete proposal");
      }

      setProposals((prev) => prev.filter((p) => p.proposal_id !== id));
    } catch (err) {
      console.error("Error deleting proposal:", err);
      setError(err.message || "Failed to delete proposal");
    }
  };

  const handleSendProposal = async (id) => {
    try {
      const response = await fetch(`/api/admin/proposals/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "sent" }),
      });

      if (!response.ok) {
        throw new Error("Failed to send proposal");
      }

      setProposals((prev) =>
        prev.map((p) =>
          p.proposal_id === id
            ? { ...p, status: "sent", sent_at: new Date().toISOString() }
            : p
        )
      );
    } catch (err) {
      console.error("Error sending proposal:", err);
      setError(err.message || "Failed to send proposal");
    }
  };

  const getStatusBadgeClass = (status) => {
    const normalized = (status || "").toLowerCase();
    const statusMap = {
      draft: "bg-recessed text-ink-secondary border border-line-strong",
      sent: "bg-accent-2 text-ink-main border border-line-strong",
      viewed: "bg-loud-soft text-loud border border-loud-border",
      accepted: "bg-status-ok/15 text-status-ok border border-status-ok/30",
      rejected: "bg-status-err-bg text-status-err border border-status-err/30",
      paid: "bg-status-ok/15 text-status-ok border border-status-ok/30",
      completed: "bg-status-ok/15 text-status-ok border border-status-ok/30",
      issued: "bg-accent-2 text-ink-main border border-line-strong",
      failed: "bg-status-err-bg text-status-err border border-status-err/30",
    };
    return (
      statusMap[normalized] ||
      "bg-recessed text-ink-secondary border border-line-strong"
    );
  };

  const getStatusDisplay = (status) => {
    const displayMap = {
      draft: "📝 Draft",
      sent: "📧 Sent",
      viewed: "👁️ Viewed",
      accepted: "✓ Accepted",
      rejected: "✕ Rejected",
      paid: "💰 Paid",
    };
    return displayMap[status] || status;
  };

  return (
    <div className="bg-accent border border-line rounded-2xl p-6 sm:p-8 shadow-soft space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-line">
        <div>
          <h1 className="text-2xl font-bold text-ink-main">Proposals</h1>
          <p className="text-sm text-ink-muted mt-1">
            Manage and track all client proposals
          </p>
        </div>
        <button
          onClick={() => router.push("/admin?tab=create-proposal")}
          className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-loud hover:bg-loud-hover text-loud-ink text-sm font-semibold transition-colors whitespace-nowrap"
        >
          + Create New Proposal
        </button>
      </div>

      {error && (
        <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-status-err-bg border border-status-err/40 text-status-err text-sm font-medium">
          <span>{error}</span>
          <button
            onClick={() => setError("")}
            className="text-status-err hover:opacity-75 text-base leading-none"
          >
            ✕
          </button>
        </div>
      )}

      <div className="flex flex-col md:flex-row gap-3">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search by name, email, or proposal ID..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setPage(1);
            }}
            className="w-full px-3.5 py-2.5 rounded-lg bg-recessed border border-line-strong text-ink-main placeholder:text-ink-muted text-sm focus:outline-none focus:border-loud transition-colors"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            className="px-3.5 py-2.5 rounded-lg bg-recessed border border-line-strong text-ink-main text-sm focus:outline-none focus:border-loud transition-colors min-w-[150px]"
          >
            <option value="all">All Status</option>
            <option value="draft">Draft</option>
            <option value="sent">Sent</option>
            <option value="viewed">Viewed</option>
            <option value="accepted">Accepted</option>
            <option value="rejected">Rejected</option>
            <option value="paid">Paid</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3.5 py-2.5 rounded-lg bg-recessed border border-line-strong text-ink-main text-sm focus:outline-none focus:border-loud transition-colors min-w-[150px]"
          >
            <option value="created">Newest First</option>
            <option value="amount">Amount</option>
            <option value="name">Client Name</option>
          </select>
        </div>
      </div>

      {isLoading && (
        <div className="flex flex-col items-center justify-center py-14 text-ink-muted gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-line-strong border-t-loud animate-spin" />
          <p className="text-sm">Loading proposals...</p>
        </div>
      )}

      {!isLoading && proposals.length === 0 && (
        <div className="flex flex-col items-center justify-center text-center py-14 px-6 rounded-xl bg-main-alt border border-line space-y-3">
          <div className="text-4xl">📋</div>
          <h3 className="text-lg font-semibold text-ink-main">
            No proposals found
          </h3>
          <p className="text-sm text-ink-muted max-w-sm">
            {searchTerm || statusFilter !== "all"
              ? "Try adjusting your filters"
              : "Create your first proposal to get started"}
          </p>
          <button
            onClick={() => router.push("/admin?tab=create-proposal")}
            className="mt-2 inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-loud hover:bg-loud-hover text-loud-ink text-sm font-semibold transition-colors"
          >
            + Create New Proposal
          </button>
        </div>
      )}

      {!isLoading && proposals.length > 0 && (
        <>
          <div className="overflow-x-auto rounded-xl border border-line bg-main-alt">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-recessed border-b border-line">
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-ink-muted whitespace-nowrap">
                    Proposal ID
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-ink-muted whitespace-nowrap">
                    Client Name
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-ink-muted whitespace-nowrap">
                    Project
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-ink-muted whitespace-nowrap">
                    Amount
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-ink-muted whitespace-nowrap">
                    Status
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-ink-muted whitespace-nowrap">
                    Created
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-ink-muted whitespace-nowrap">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {proposals.map((proposal) => (
                  <tr
                    key={proposal.proposal_id}
                    className="hover:bg-accent-2/40 transition-colors"
                  >
                    <td className="px-4 py-3 whitespace-nowrap">
                      <code className="px-2 py-1 rounded bg-recessed border border-line font-mono text-xs text-ink-secondary">
                        {proposal.proposal_id || "N/A"}
                      </code>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-medium text-ink-main">
                        {proposal.client_name}
                      </div>
                      <div className="text-xs text-ink-muted mt-0.5">
                        {proposal.client_email}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-ink-secondary">
                      {proposal.project_title || "N/A"}
                    </td>
                    <td className="px-4 py-3 font-semibold text-ink-main whitespace-nowrap">
                      ₹{parseFloat(proposal.total_amount || 0).toFixed(2)}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium capitalize ${getStatusBadgeClass(
                          proposal.status
                        )}`}
                      >
                        {getStatusDisplay(proposal.status)}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-ink-muted whitespace-nowrap">
                      {new Date(proposal.created_at).toLocaleDateString(
                        "en-IN"
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          onClick={() =>
                            router.push(`/proposals/${proposal.proposal_id}`)
                          }
                          className="px-2.5 py-1 rounded-full bg-accent hover:bg-accent-2 text-ink-main border border-line-strong text-xs font-medium transition-colors whitespace-nowrap"
                          title="View Proposal"
                        >
                          👁️ View
                        </button>
                        <button
                          onClick={() =>
                            router.push(
                              `/admin/proposals/${proposal.proposal_id}/edit`
                            )
                          }
                          className="px-2.5 py-1 rounded-full bg-accent hover:bg-accent-2 text-ink-main border border-line-strong text-xs font-medium transition-colors whitespace-nowrap"
                          title="Edit Proposal"
                        >
                          ✏️ Edit
                        </button>
                        <button
                          onClick={() => handleViewInvoices(proposal)}
                          className="px-2.5 py-1 rounded-full bg-accent hover:bg-accent-2 text-ink-main border border-line-strong text-xs font-medium transition-colors whitespace-nowrap"
                          title="View Invoices"
                        >
                          📄 Invoices
                        </button>
                        {proposal.status === "draft" && (
                          <button
                            onClick={() =>
                              handleSendProposal(proposal.proposal_id)
                            }
                            className="px-2.5 py-1 rounded-full bg-loud-soft hover:bg-loud text-loud hover:text-loud-ink border border-loud-border text-xs font-medium transition-colors whitespace-nowrap"
                            title="Send to Client"
                          >
                            📧 Send
                          </button>
                        )}
                        <button
                          onClick={() => handleDelete(proposal.proposal_id)}
                          className="px-2.5 py-1 rounded-full bg-status-err-bg hover:bg-status-err text-status-err hover:text-white border border-status-err/30 text-xs font-medium transition-colors whitespace-nowrap"
                          title="Delete Proposal"
                        >
                          🗑️ Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-4 pt-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-4 py-2 rounded-full bg-main-alt hover:bg-accent-2 text-ink-main border border-line-strong text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                ← Previous
              </button>

              <div className="text-sm text-ink-muted">
                Page {page} of {totalPages}
              </div>

              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="px-4 py-2 rounded-full bg-main-alt hover:bg-accent-2 text-ink-main border border-line-strong text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next →
              </button>
            </div>
          )}
        </>
      )}

      {showInvoicesModal && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setShowInvoicesModal(false)}
        >
          <div
            className="w-full max-w-4xl bg-accent border border-line rounded-2xl shadow-elev overflow-hidden flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-line bg-main-alt">
              <h2 className="text-lg font-semibold text-ink-main">
                📄 Invoice History
              </h2>
              <button
                onClick={() => setShowInvoicesModal(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-ink-muted hover:text-ink-main hover:bg-accent-2 transition-colors"
              >
                ✕
              </button>
            </div>

            {selectedProposalForInvoices && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 px-6 py-4 bg-recessed border-b border-line text-sm">
                <div>
                  <span className="text-ink-muted">Proposal ID: </span>
                  <strong className="text-ink-main font-mono">
                    {selectedProposalForInvoices.proposal_id}
                  </strong>
                </div>
                <div>
                  <span className="text-ink-muted">Client: </span>
                  <strong className="text-ink-main">
                    {selectedProposalForInvoices.client_name}
                  </strong>
                </div>
                <div>
                  <span className="text-ink-muted">Amount: </span>
                  <strong className="text-loud">
                    ₹
                    {parseFloat(
                      selectedProposalForInvoices.total_amount || 0
                    ).toFixed(2)}
                  </strong>
                </div>
              </div>
            )}

            <div className="p-6 overflow-y-auto flex-1">
              {invoices.length === 0 ? (
                <div className="py-12 text-center text-sm text-ink-muted bg-main-alt rounded-xl border border-line">
                  No invoices generated yet
                </div>
              ) : (
                <div className="overflow-x-auto rounded-xl border border-line bg-main-alt">
                  <table className="w-full border-collapse text-sm">
                    <thead>
                      <tr className="bg-recessed border-b border-line">
                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-ink-muted whitespace-nowrap">
                          Invoice ID
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-ink-muted whitespace-nowrap">
                          Type
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-ink-muted whitespace-nowrap">
                          Amount
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-ink-muted whitespace-nowrap">
                          Status
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-ink-muted whitespace-nowrap">
                          Generated
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-ink-muted whitespace-nowrap">
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line">
                      {invoices.map((invoice) => (
                        <tr
                          key={invoice.id}
                          className="hover:bg-accent-2/40 transition-colors"
                        >
                          <td className="px-4 py-3 whitespace-nowrap">
                            <code className="px-2 py-0.5 rounded bg-recessed border border-line font-mono text-xs text-ink-secondary">
                              {invoice.razorpay_invoice_id || "N/A"}
                            </code>
                          </td>
                          <td className="px-4 py-3 text-ink-secondary whitespace-nowrap">
                            {invoice.invoice_type === "milestone"
                              ? "🎯 Milestone"
                              : "💳 Full Payment"}
                          </td>
                          <td className="px-4 py-3 font-semibold text-ink-main whitespace-nowrap">
                            ₹{parseFloat(invoice.amount || 0).toFixed(2)}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap">
                            <span
                              className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium capitalize ${getStatusBadgeClass(
                                invoice.status
                              )}`}
                            >
                              {invoice.status || "draft"}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-ink-muted whitespace-nowrap">
                            {new Date(invoice.generated_at).toLocaleDateString(
                              "en-IN"
                            )}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap">
                            {invoice.short_url ? (
                              <a
                                href={invoice.short_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center px-3 py-1 rounded-full bg-loud-soft hover:bg-loud text-loud hover:text-loud-ink border border-loud-border text-xs font-medium transition-colors"
                              >
                                ⬇️ Download PDF
                              </a>
                            ) : (
                              <span className="text-xs text-ink-muted">
                                No URL
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="flex justify-end px-6 py-4 border-t border-line bg-main-alt">
              <button
                onClick={() => setShowInvoicesModal(false)}
                className="px-6 py-2 rounded-full bg-loud hover:bg-loud-hover text-loud-ink text-sm font-semibold transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
