"use client";

import { useState } from "react";

export default function Step1ClientCompanyDetails({
  formData,
  updateFields,
  errors = {},
}) {
  const [localErrors, setLocalErrors] = useState(errors);
  const [touched, setTouched] = useState({});

  const handleBlur = (field) => {
    const newErrors = { ...localErrors };
    const value = formData[field];

    switch (field) {
      case "client_name":
        if (!value?.trim()) {
          newErrors.client_name = "Client name is required";
        } else {
          delete newErrors.client_name;
        }
        break;
      case "client_email":
        if (!value?.trim()) {
          newErrors.client_email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(value)) {
          newErrors.client_email = "Invalid email format";
        } else {
          delete newErrors.client_email;
        }
        break;
      case "client_phone":
        if (!value?.trim()) {
          newErrors.client_phone = "Phone is required";
        } else if (!/^\d{10}$/.test(value.replace(/\D/g, ""))) {
          newErrors.client_phone = "Phone must be 10 digits";
        } else {
          delete newErrors.client_phone;
        }
        break;
      case "company_name":
        if (!value?.trim()) {
          newErrors.company_name = "Company name is required";
        } else {
          delete newErrors.company_name;
        }
        break;
      case "company_email":
        if (!value?.trim()) {
          newErrors.company_email = "Company email is required";
        } else if (!/\S+@\S+\.\S+/.test(value)) {
          newErrors.company_email = "Invalid email format";
        } else {
          delete newErrors.company_email;
        }
        break;
      case "company_phone":
        if (!value?.trim()) {
          newErrors.company_phone = "Company phone is required";
        } else if (!/^\d{10}$/.test(value.replace(/\D/g, ""))) {
          newErrors.company_phone = "Phone must be 10 digits";
        } else {
          delete newErrors.company_phone;
        }
        break;
    }

    setLocalErrors(newErrors);
  };

  const handlePhoneChange = (value) => {
    const digitsOnly = value.replace(/\D/g, "");
    if (digitsOnly.length <= 5) {
      return digitsOnly;
    } else if (digitsOnly.length <= 10) {
      return `${digitsOnly.slice(0, 5)}-${digitsOnly.slice(5)}`;
    }
    return `${digitsOnly.slice(0, 5)}-${digitsOnly.slice(5, 10)}`;
  };

  const inputBase =
    "w-full px-3.5 py-2.5 rounded-lg bg-recessed border border-line-strong text-ink-main placeholder:text-ink-muted text-sm focus:outline-none focus:border-loud transition-colors";
  const inputErr = "border-status-err focus:border-status-err";

  return (
    <div className="space-y-6">
      <div className="bg-main-alt border border-line rounded-2xl p-6">
        <div className="mb-5 pb-3 border-b border-line">
          <h3 className="text-lg font-semibold text-ink-main">
            👤 Client Information
          </h3>
          <p className="text-sm text-ink-muted mt-1">
            Enter your client&apos;s contact details
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-ink-secondary mb-1.5">
              Full Name <span className="text-status-err">*</span>
            </label>
            <input
              type="text"
              className={`${inputBase} ${
                touched.client_name && localErrors.client_name ? inputErr : ""
              }`}
              value={formData.clientName || ""}
              onChange={(e) => {
                updateFields({ clientName: e.target.value });
                setTouched({ ...touched, client_name: true });
              }}
              placeholder="John Doe"
            />
            {touched.client_name && localErrors.client_name && (
              <span className="block text-xs text-status-err mt-1.5">
                {localErrors.client_name}
              </span>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-ink-secondary mb-1.5">
              Email <span className="text-status-err">*</span>
            </label>
            <input
              type="email"
              className={`${inputBase} ${
                touched.client_email && localErrors.client_email ? inputErr : ""
              }`}
              value={formData.clientEmail || ""}
              onChange={(e) => {
                updateFields({ clientEmail: e.target.value });
                setTouched({ ...touched, client_email: true });
              }}
              placeholder="john@example.com"
            />
            {touched.client_email && localErrors.client_email && (
              <span className="block text-xs text-status-err mt-1.5">
                {localErrors.client_email}
              </span>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-ink-secondary mb-1.5">
              Phone <span className="text-status-err">*</span>
            </label>
            <input
              type="tel"
              className={`${inputBase} ${
                touched.client_phone && localErrors.client_phone ? inputErr : ""
              }`}
              value={formData.clientPhone || ""}
              onChange={(e) => {
                updateFields({ clientPhone: e.target.value });
                setTouched({ ...touched, client_phone: true });
              }}
              placeholder="(123) 456-7890"
            />
            {touched.client_phone && localErrors.client_phone && (
              <span className="block text-xs text-status-err mt-1.5">
                {localErrors.client_phone}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="bg-main-alt border border-line rounded-2xl p-6">
        <div className="mb-5 pb-3 border-b border-line">
          <h3 className="text-lg font-semibold text-ink-main">
            🏢 Company Information
          </h3>
          <p className="text-sm text-ink-muted mt-1">
            Tell us about the client&apos;s company
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-ink-secondary mb-1.5">
              Company Name <span className="text-status-err">*</span>
            </label>
            <input
              type="text"
              className={`${inputBase} ${
                touched.company_name && localErrors.company_name ? inputErr : ""
              }`}
              value={formData.companyName || ""}
              onChange={(e) => {
                updateFields({ companyName: e.target.value });
                setTouched({ ...touched, company_name: true });
              }}
              placeholder="ABC Corporation"
            />
            {touched.company_name && localErrors.company_name && (
              <span className="block text-xs text-status-err mt-1.5">
                {localErrors.company_name}
              </span>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-ink-secondary mb-1.5">
              Email <span className="text-status-err">*</span>
            </label>
            <input
              type="email"
              className={`${inputBase} ${
                touched.company_email && localErrors.company_email
                  ? inputErr
                  : ""
              }`}
              value={formData.companyEmail || ""}
              onChange={(e) => {
                updateFields({ companyEmail: e.target.value });
                setTouched({ ...touched, company_email: true });
              }}
              placeholder="contact@company.com"
            />
            {touched.company_email && localErrors.company_email && (
              <span className="block text-xs text-status-err mt-1.5">
                {localErrors.company_email}
              </span>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-ink-secondary mb-1.5">
              Phone <span className="text-status-err">*</span>
            </label>
            <input
              type="tel"
              className={`${inputBase} ${
                touched.company_phone && localErrors.company_phone
                  ? inputErr
                  : ""
              }`}
              value={formData.companyPhone || ""}
              onChange={(e) => {
                updateFields({ companyPhone: e.target.value });
                setTouched({ ...touched, company_phone: true });
              }}
              placeholder="(123) 456-7890"
            />
            {touched.company_phone && localErrors.company_phone && (
              <span className="block text-xs text-status-err mt-1.5">
                {localErrors.company_phone}
              </span>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-ink-secondary mb-1.5">
              Old Website URL{" "}
              <span className="text-xs font-normal text-ink-muted">
                (Optional)
              </span>
            </label>
            <input
              type="url"
              className={inputBase}
              value={formData.oldWebsiteUrl || ""}
              onChange={(e) => updateFields({ oldWebsiteUrl: e.target.value })}
              placeholder="https://example.com"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
