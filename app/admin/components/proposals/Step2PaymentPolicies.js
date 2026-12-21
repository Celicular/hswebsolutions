"use client";

import { useState } from "react";

export default function Step2PaymentPolicies({
  formData,
  updateFields,
  onNext,
  onPrev,
}) {
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const isValidUrl = (string) => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };

  const togglePaymentMethod = (method) => {
    const current = formData.paymentMethods || [];
    const updated = current.includes(method)
      ? current.filter((m) => m !== method)
      : [...current, method];
    updateFields({ paymentMethods: updated });
  };

  const validateStep = () => {
    const newErrors = {};

    if (!formData.pdfLink?.trim()) {
      newErrors.pdfLink = "PDF link is required";
    } else if (!isValidUrl(formData.pdfLink)) {
      newErrors.pdfLink = "Please enter a valid URL";
    }

    if (!formData.paymentTerms?.trim()) {
      newErrors.paymentTerms = "Payment terms are required";
    }

    if (!formData.paymentMethods || formData.paymentMethods.length === 0) {
      newErrors.paymentMethods = "Select at least one payment method";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      onNext();
    }
  };

  const paymentOptions = [
    { id: "credit", label: "💳 Credit Card" },
    { id: "debit", label: "💳 Debit Card" },
    { id: "razorpay", label: "🔐 Razorpay" },
    { id: "upi", label: "📱 UPI" },
    { id: "cheque", label: "📄 Cheque" },
  ];

  const inputBase =
    "w-full px-3.5 py-2.5 rounded-lg bg-recessed border border-line-strong text-ink-main placeholder:text-ink-muted text-sm focus:outline-none focus:border-loud transition-colors";
  const inputErr = "border-status-err focus:border-status-err";

  return (
    <div className="space-y-6">
      <div className="bg-main-alt border border-line rounded-2xl p-6">
        <div className="mb-5 pb-3 border-b border-line">
          <h3 className="text-lg font-semibold text-ink-main">
            📄 Proposal Document
          </h3>
          <p className="text-sm text-ink-muted mt-1">
            Upload your proposal document to share with the client
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-ink-secondary mb-1.5">
            Proposal PDF Link <span className="text-status-err">*</span>
          </label>
          <input
            type="url"
            className={`${inputBase} ${
              touched.pdfLink && errors.pdfLink ? inputErr : ""
            }`}
            value={formData.pdfLink || ""}
            onChange={(e) => {
              updateFields({ pdfLink: e.target.value });
              setTouched({ ...touched, pdfLink: true });
            }}
            placeholder="https://drive.google.com/file/d/..."
          />
          {touched.pdfLink && errors.pdfLink && (
            <span className="block text-xs text-status-err mt-1.5">
              {errors.pdfLink}
            </span>
          )}
          <small className="block text-xs text-ink-muted mt-2">
            ✓ Google Drive link, Dropbox, or any hosted PDF URL
          </small>
        </div>
      </div>

      <div className="bg-main-alt border border-line rounded-2xl p-6">
        <div className="mb-5 pb-3 border-b border-line">
          <h3 className="text-lg font-semibold text-ink-main">
            💰 Payment Methods
          </h3>
          <p className="text-sm text-ink-muted mt-1">
            Select all payment methods you accept
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {paymentOptions.map((option) => {
            const isSelected = (formData.paymentMethods || []).includes(
              option.id
            );
            return (
              <label
                key={option.id}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-sm font-medium cursor-pointer transition-colors ${
                  isSelected
                    ? "border-loud bg-loud-soft text-ink-main"
                    : "border-line-strong bg-recessed text-ink-secondary hover:bg-accent-2"
                }`}
              >
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => togglePaymentMethod(option.id)}
                  className="cursor-pointer accent-loud w-4 h-4"
                />
                <span>{option.label}</span>
              </label>
            );
          })}
        </div>
        {touched.paymentMethods && errors.paymentMethods && (
          <span className="block text-xs text-status-err mt-3">
            {errors.paymentMethods}
          </span>
        )}
      </div>

      <div className="bg-main-alt border border-line rounded-2xl p-6">
        <div className="mb-5 pb-3 border-b border-line">
          <h3 className="text-lg font-semibold text-ink-main">
            📋 Payment Terms &amp; Conditions
          </h3>
          <p className="text-sm text-ink-muted mt-1">
            Define your payment policies and terms
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-ink-secondary mb-1.5">
            Terms <span className="text-status-err">*</span>
          </label>
          <textarea
            className={`${inputBase} min-h-[140px] resize-y p-3.5 ${
              touched.paymentTerms && errors.paymentTerms ? inputErr : ""
            }`}
            value={formData.paymentTerms || ""}
            onChange={(e) => {
              updateFields({ paymentTerms: e.target.value });
              setTouched({ ...touched, paymentTerms: true });
            }}
            placeholder="e.g., 50% advance payment required. Remaining 50% upon project completion..."
          />
          {touched.paymentTerms && errors.paymentTerms && (
            <span className="block text-xs text-status-err mt-1.5">
              {errors.paymentTerms}
            </span>
          )}
          <small className="block text-xs text-ink-muted mt-2">
            Include advance payment %, milestone payments, late fees, refund
            policy
          </small>
        </div>
      </div>

      <div className="bg-main-alt border border-line rounded-2xl p-6">
        <div className="mb-5 pb-3 border-b border-line">
          <h3 className="text-lg font-semibold text-ink-main">
            ⚙️ Additional Policies
          </h3>
          <p className="text-sm text-ink-muted mt-1">
            Any extra terms or conditions (optional)
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-ink-secondary mb-1.5">
            Extra Terms
          </label>
          <textarea
            className={`${inputBase} min-h-[120px] resize-y p-3.5`}
            value={formData.additionalPolicies || ""}
            onChange={(e) =>
              updateFields({ additionalPolicies: e.target.value })
            }
            placeholder="e.g., Revision limits, support duration, warranty period, etc."
          />
          <small className="block text-xs text-ink-muted mt-2">
            Optional: Scope limitations, revision limits, support terms
          </small>
        </div>
      </div>
    </div>
  );
}
