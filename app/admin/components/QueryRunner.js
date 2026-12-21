"use client";

import { useState } from "react";

export default function QueryRunner() {
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [sqlQuery, setSqlQuery] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const handleAuthenticate = (e) => {
    e.preventDefault();
    if (password === "QueryRunner@2025") {
      setIsAuthenticated(true);
      setPassword("");
      setError("");
    } else {
      setError("Invalid password");
      setPassword("");
    }
  };

  const handleRunQuery = async (e) => {
    e.preventDefault();
    if (!sqlQuery.trim()) {
      setError("Please enter a SQL query");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);
    setSuccessMessage("");

    try {
      const response = await fetch("/api/admin/proposals/query-runner", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query: sqlQuery }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to execute query");
      }

      setSuccessMessage("✓ Query executed successfully!");
      setResult(data.result);
      setSqlQuery("");
      setTimeout(() => setSuccessMessage(""), 5000);
    } catch (err) {
      setError(err.message || "Failed to execute query");
    } finally {
      setLoading(false);
    }
  };

  const loadSchemaQuery = () => {
    const schemaQuery = `-- Database Schema for Proposals Management Module
-- Run this via the Query Runner API or manually

-- 1. Main Proposals Table
CREATE TABLE IF NOT EXISTS proposals (
  id INT AUTO_INCREMENT PRIMARY KEY,
  proposal_id CHAR(8) NOT NULL UNIQUE,
  
  -- Client Information
  client_name VARCHAR(100) NOT NULL,
  client_phone VARCHAR(20) NOT NULL,
  client_email VARCHAR(100) NOT NULL,
  
  -- Company Information
  company_name VARCHAR(100) NOT NULL,
  company_phone VARCHAR(20) NOT NULL,
  company_email VARCHAR(100) NOT NULL,
  old_website_url VARCHAR(255) NULL,
  
  -- Proposal Document
  pdf_google_drive_link VARCHAR(500) NOT NULL,
  
  -- Payment Information
  payment_policies TEXT NOT NULL,
  total_amount DECIMAL(10, 2) NOT NULL,
  advance_payment_count INT NOT NULL DEFAULT 0,
  milestone_count INT NOT NULL DEFAULT 0,
  milestones JSON,
  
  -- Additional Fields
  notes TEXT NULL,
  
  -- Status and Metadata
  status ENUM('draft', 'sent', 'viewed', 'paid', 'completed', 'expired', 'rejected') DEFAULT 'draft',
  payment_status ENUM('pending', 'partially_paid', 'fully_paid') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  viewed_at TIMESTAMP NULL,
  
  -- Tracking
  created_by INT,
  
  INDEX idx_proposal_id (proposal_id),
  INDEX idx_client_email (client_email),
  INDEX idx_status (status),
  INDEX idx_payment_status (payment_status),
  INDEX idx_created_at (created_at)
);

-- 2. Payment Tracking Table
CREATE TABLE IF NOT EXISTS proposal_payments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  proposal_id CHAR(8) NOT NULL,
  payment_type ENUM('advance', 'milestone', 'full') NOT NULL,
  milestone_id INT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  payment_method VARCHAR(50),
  razorpay_order_id VARCHAR(100) NULL,
  razorpay_payment_id VARCHAR(100) NULL,
  transaction_id VARCHAR(100) NULL,
  payment_date TIMESTAMP NULL,
  status ENUM('pending', 'initiated', 'completed', 'failed', 'refunded') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  FOREIGN KEY (proposal_id) REFERENCES proposals(proposal_id) ON DELETE CASCADE,
  INDEX idx_proposal_id (proposal_id),
  INDEX idx_status (status),
  INDEX idx_razorpay_payment_id (razorpay_payment_id)
);

-- 3. Audit Log Table
CREATE TABLE IF NOT EXISTS proposal_audit_log (
  id INT AUTO_INCREMENT PRIMARY KEY,
  proposal_id CHAR(8) NOT NULL,
  action VARCHAR(100) NOT NULL,
  changed_by INT,
  old_value JSON NULL,
  new_value JSON NULL,
  ip_address VARCHAR(50) NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (proposal_id) REFERENCES proposals(proposal_id) ON DELETE CASCADE,
  INDEX idx_proposal_id (proposal_id),
  INDEX idx_action (action)
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_proposal_created ON proposals(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_payment_proposal ON proposal_payments(proposal_id);`;
    setSqlQuery(schemaQuery);
  };

  if (!isAuthenticated) {
    return (
      <div className="bg-accent border border-line rounded-2xl p-6 sm:p-8 shadow-soft">
        <h2 className="text-xl font-semibold text-ink-main mb-2 pb-2 border-b border-line">
          Query Runner
        </h2>
        <p className="text-sm text-ink-muted mb-6">
          Execute custom SQL queries for database setup and management. This
          tool requires authentication.
        </p>

        <form
          onSubmit={handleAuthenticate}
          className="bg-main-alt border border-line rounded-xl p-6 space-y-4 max-w-lg"
        >
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-ink-secondary mb-1.5"
            >
              Query Runner Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password to access Query Runner"
              className="w-full px-3.5 py-2.5 rounded-lg bg-recessed border border-line-strong text-ink-main placeholder:text-ink-muted text-sm focus:outline-none focus:border-loud transition-colors"
            />
          </div>

          {error && (
            <div className="px-4 py-3 rounded-xl bg-status-err-bg border border-status-err/40 text-status-err text-sm font-medium">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-loud hover:bg-loud-hover text-loud-ink text-sm font-semibold transition-colors"
          >
            Authenticate
          </button>
        </form>

        <div className="mt-6 p-5 rounded-xl bg-loud-soft border border-loud-border max-w-lg">
          <h3 className="text-sm font-semibold text-loud mb-1.5">
            Default Password
          </h3>
          <p className="text-sm text-ink-main">
            <code className="px-2 py-0.5 rounded bg-recessed border border-line font-mono text-xs text-ink-main">
              QueryRunner@2025
            </code>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-accent border border-line rounded-2xl p-6 sm:p-8 shadow-soft space-y-6">
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-line">
        <h2 className="text-xl font-semibold text-ink-main">Query Runner</h2>
        <button
          onClick={() => setIsAuthenticated(false)}
          className="inline-flex items-center justify-center px-5 py-2 rounded-full bg-main-alt hover:bg-accent-2 text-ink-main border border-line-strong text-sm font-medium transition-colors"
        >
          Lock
        </button>
      </div>

      <div className="p-4 rounded-xl bg-loud-soft border border-loud-border">
        <h3 className="text-sm font-semibold text-loud mb-1">
          ⚠️ Advanced Tool
        </h3>
        <p className="text-sm text-ink-secondary">
          Execute SQL queries directly. Be careful with DELETE and DROP
          commands.
        </p>
      </div>

      {successMessage && (
        <div className="px-4 py-3 rounded-xl bg-status-ok/15 border border-status-ok/40 text-status-ok text-sm font-medium">
          {successMessage}
        </div>
      )}

      {error && (
        <div className="px-4 py-3 rounded-xl bg-status-err-bg border border-status-err/40 text-status-err text-sm font-medium">
          {error}
        </div>
      )}

      <form
        onSubmit={handleRunQuery}
        className="bg-main-alt border border-line rounded-xl p-6 space-y-4"
      >
        <div>
          <label
            htmlFor="sqlQuery"
            className="block text-sm font-medium text-ink-secondary mb-1.5"
          >
            SQL Query
          </label>
          <textarea
            id="sqlQuery"
            value={sqlQuery}
            onChange={(e) => setSqlQuery(e.target.value)}
            placeholder="Enter your SQL query here..."
            rows="12"
            className="w-full px-4 py-3 rounded-lg bg-recessed border border-line-strong text-ink-main placeholder:text-ink-muted font-mono text-sm leading-relaxed focus:outline-none focus:border-loud transition-colors resize-y"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={loadSchemaQuery}
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-accent hover:bg-accent-2 text-ink-main border border-line-strong text-sm font-medium transition-colors"
          >
            Load Proposals Schema
          </button>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-loud hover:bg-loud-hover text-loud-ink text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Executing..." : "Execute Query"}
          </button>
        </div>
      </form>

      {result && (
        <div className="p-5 rounded-xl bg-main-alt border border-line">
          <h3 className="text-base font-semibold text-ink-main mb-3">
            Query Result
          </h3>
          <pre className="max-h-96 overflow-auto p-4 rounded-lg bg-recessed border border-line font-mono text-xs sm:text-sm text-ink-secondary leading-relaxed whitespace-pre-wrap break-words">
            {typeof result === "string"
              ? result
              : JSON.stringify(result, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
