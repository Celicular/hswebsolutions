"use client";

import { useState } from "react";

export default function Step4Review({
  formData,
  updateFields,
  onPrev,
  onSubmit,
  isSubmitting,
}) {
  const [errors, setErrors] = useState({});

  const validateStep = () => {
    const newErrors = {};

    if (!formData.clientName?.trim())
      newErrors.clientName = "Client name is required";
    if (!formData.clientEmail?.trim())
      newErrors.clientEmail = "Client email is required";
    if (!formData.clientPhone?.trim())
      newErrors.clientPhone = "Client phone is required";
    if (!formData.companyName?.trim())
      newErrors.companyName = "Company name is required";
    if (!formData.totalProjectCost)
      newErrors.totalProjectCost = "Project cost is required";
    if (!formData.milestones || formData.milestones.length === 0) {
      newErrors.milestones = "At least one milestone is required";
    }
    if (!formData.pdfLink?.trim()) newErrors.pdfLink = "PDF link is required";
    if (!formData.paymentTerms?.trim())
      newErrors.paymentTerms = "Payment terms are required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateStep()) return;

    if (onSubmit) {
      await onSubmit();
    }
  };

  const totalMilestoneAmount = (formData.milestones || []).reduce(
    (sum, m) => sum + (m.amount || 0),
    0
  );

  const ReviewSection = ({ title, icon, children }) => (
    <div className="bg-main-alt border border-line rounded-2xl p-6">
      <div className="mb-5 pb-3 border-b border-line">
        <h3 className="text-lg font-semibold text-ink-main">
          {icon} {title}
        </h3>
      </div>
      {children}
    </div>
  );

  return (
    <div className="space-y-6">
      {errors.milestones && (
        <div className="px-4 py-3 rounded-xl bg-status-err-bg border border-status-err/40 text-status-err text-sm font-medium">
          ✕ {errors.milestones}
        </div>
      )}

      <ReviewSection title="Client Information" icon="👤">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-ink-muted">
              Full Name
            </span>
            <span className="text-sm font-medium text-ink-main">
              {formData.clientName || "—"}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-ink-muted">Email</span>
            <span className="text-sm font-medium text-ink-main break-all">
              {formData.clientEmail || "—"}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-ink-muted">Phone</span>
            <span className="text-sm font-medium text-ink-main">
              {formData.clientPhone || "—"}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-ink-muted">Company</span>
            <span className="text-sm font-medium text-ink-main">
              {formData.companyName || "—"}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-ink-muted">
              Company Email
            </span>
            <span className="text-sm font-medium text-ink-main break-all">
              {formData.companyEmail || "—"}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-ink-muted">
              Company Phone
            </span>
            <span className="text-sm font-medium text-ink-main">
              {formData.companyPhone || "—"}
            </span>
          </div>
        </div>
      </ReviewSection>

      <ReviewSection title="Project Milestones" icon="🎯">
        <div className="space-y-4">
          {(formData.milestones || []).map((milestone, index) => (
            <div
              key={milestone.id}
              className="bg-accent border border-line rounded-xl p-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div>
                  <h4 className="text-base font-semibold text-ink-main">
                    #{index + 1} {milestone.title}
                  </h4>
                  {milestone.description && (
                    <p className="text-sm text-ink-secondary mt-1.5">
                      {milestone.description}
                    </p>
                  )}
                </div>
                <div className="sm:text-right">
                  <small className="text-xs text-ink-muted">Amount</small>
                  <p className="text-lg font-bold text-loud mt-0.5">
                    ₹{milestone.amount.toFixed(2)}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 pt-4 border-t border-line">
                <div>
                  <small className="text-xs text-ink-muted">Due Date</small>
                  <p className="text-sm font-semibold text-ink-main mt-1">
                    {new Date(milestone.dueDate).toLocaleDateString("en-IN")}
                  </p>
                </div>
                {milestone.deliverables && (
                  <div>
                    <small className="text-xs text-ink-muted">
                      Deliverables
                    </small>
                    <p className="text-sm text-ink-secondary mt-1">
                      {milestone.deliverables}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 p-5 rounded-xl bg-loud-soft border border-loud-border grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <small className="text-xs font-medium text-ink-secondary">
              Total Milestone Value
            </small>
            <p className="text-2xl font-bold text-loud mt-1">
              ₹{totalMilestoneAmount.toFixed(2)}
            </p>
          </div>
          <div>
            <small className="text-xs font-medium text-ink-secondary">
              Total Project Cost
            </small>
            <p className="text-2xl font-bold text-status-ok mt-1">
              ₹{parseFloat(formData.totalProjectCost || 0).toFixed(2)}
            </p>
          </div>
        </div>
      </ReviewSection>

      <ReviewSection title="Payment & Policies" icon="💰">
        <div className="space-y-4">
          <div>
            <span className="text-xs font-medium text-ink-muted block mb-2">
              Payment Methods
            </span>
            <div className="flex flex-wrap gap-2">
              {(formData.paymentMethods || []).map((method) => (
                <span
                  key={method}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-status-ok/15 border border-status-ok/30 text-status-ok text-xs font-semibold"
                >
                  ✓ {method}
                </span>
              ))}
            </div>
          </div>

          {formData.paymentTerms && (
            <div className="pt-4 border-t border-line">
              <p className="text-xs font-semibold text-ink-muted uppercase tracking-wide mb-2">
                Payment Terms &amp; Conditions
              </p>
              <p className="text-sm text-ink-secondary whitespace-pre-wrap leading-relaxed">
                {formData.paymentTerms}
              </p>
            </div>
          )}

          {formData.additionalPolicies && (
            <div className="pt-4 border-t border-line">
              <p className="text-xs font-semibold text-ink-muted uppercase tracking-wide mb-2">
                Additional Policies
              </p>
              <p className="text-sm text-ink-secondary whitespace-pre-wrap leading-relaxed">
                {formData.additionalPolicies}
              </p>
            </div>
          )}
        </div>
      </ReviewSection>

      <ReviewSection title="Proposal Document" icon="📄">
        <div className="p-4 rounded-xl bg-recessed border border-line-strong flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-sm font-medium text-ink-secondary">
              Proposal PDF Link
            </p>
            <p className="text-xs text-ink-muted mt-1 break-all">
              {formData.pdfLink}
            </p>
          </div>
          <a
            href={formData.pdfLink}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center justify-center px-5 py-2 rounded-full bg-loud hover:bg-loud-hover text-loud-ink text-sm font-semibold transition-colors"
          >
            View PDF
          </a>
        </div>
      </ReviewSection>

      <div className="bg-main-alt border border-line rounded-2xl p-6">
        <div className="mb-4 pb-3 border-b border-line">
          <h3 className="text-lg font-semibold text-ink-main">
            📝 Additional Notes
          </h3>
          <p className="text-sm text-ink-muted mt-1">
            Add any extra information for the client (optional)
          </p>
        </div>

        <textarea
          className="w-full min-h-[120px] resize-y px-3.5 py-3 rounded-lg bg-recessed border border-line-strong text-ink-main placeholder:text-ink-muted text-sm focus:outline-none focus:border-loud transition-colors"
          placeholder="Add any additional notes or special instructions..."
          value={formData.notes || ""}
          onChange={(e) => updateFields({ notes: e.target.value })}
        />
      </div>
    </div>
  );
}
