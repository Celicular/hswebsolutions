"use client";

import { useState } from "react";

export default function Step3Milestones({
  formData,
  updateFields,
  onNext,
  onPrev,
}) {
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [newMilestone, setNewMilestone] = useState({
    title: "",
    description: "",
    amount: "",
    dueDate: "",
    deliverables: "",
  });

  const milestones = formData.milestones || [];

  const handleAddMilestone = () => {
    const newErrors = {};

    if (!newMilestone.title?.trim()) newErrors.title = "Title is required";
    if (
      !newMilestone.amount ||
      isNaN(newMilestone.amount) ||
      parseFloat(newMilestone.amount) <= 0
    ) {
      newErrors.amount = "Valid amount is required";
    }
    if (!newMilestone.dueDate) newErrors.dueDate = "Due date is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const updatedMilestones = [
      ...milestones,
      {
        id: Date.now(),
        ...newMilestone,
        amount: parseFloat(newMilestone.amount),
      },
    ];

    const totalAmount = updatedMilestones.reduce(
      (sum, m) => sum + (m.amount || 0),
      0
    );

    updateFields({
      milestones: updatedMilestones,
      totalProjectCost: totalAmount.toString(),
    });
    setNewMilestone({
      title: "",
      description: "",
      amount: "",
      dueDate: "",
      deliverables: "",
    });
    setErrors({});
    setTouched({});
  };

  const handleRemoveMilestone = (id) => {
    const updated = milestones.filter((m) => m.id !== id);
    const totalAmount = updated.reduce((sum, m) => sum + (m.amount || 0), 0);

    updateFields({
      milestones: updated,
      totalProjectCost: totalAmount > 0 ? totalAmount.toString() : "",
    });
  };

  const handleMilestoneChange = (field, value) => {
    setNewMilestone((prev) => ({ ...prev, [field]: value }));
    setTouched({ ...touched, [field]: true });
  };

  const validateStep = () => {
    if (milestones.length === 0) {
      setErrors({ milestones: "Add at least one milestone" });
      return false;
    }

    const totalAmount = milestones.reduce((sum, m) => sum + (m.amount || 0), 0);
    if (
      !formData.totalProjectCost ||
      parseFloat(formData.totalProjectCost) !== totalAmount
    ) {
      setErrors({
        amount: `Milestone amounts (₹${totalAmount.toFixed(
          2
        )}) must equal total project cost (₹${parseFloat(
          formData.totalProjectCost || 0
        ).toFixed(2)})`,
      });
      return false;
    }

    return true;
  };

  const handleNext = () => {
    if (validateStep()) {
      onNext();
    }
  };

  const totalMilestoneAmount = milestones.reduce(
    (sum, m) => sum + (m.amount || 0),
    0
  );

  const inputBase =
    "w-full px-3.5 py-2.5 rounded-lg bg-recessed border border-line-strong text-ink-main placeholder:text-ink-muted text-sm focus:outline-none focus:border-loud transition-colors";
  const inputErr = "border-status-err focus:border-status-err";

  return (
    <div className="space-y-6">
      <div className="bg-main-alt border border-line rounded-2xl p-6">
        <div className="mb-5 pb-3 border-b border-line">
          <h3 className="text-lg font-semibold text-ink-main">
            🎯 Add New Milestone
          </h3>
          <p className="text-sm text-ink-muted mt-1">
            Break down your project into payment stages
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-ink-secondary mb-1.5">
              Milestone Title <span className="text-status-err">*</span>
            </label>
            <input
              type="text"
              className={`${inputBase} ${
                touched.title && errors.title ? inputErr : ""
              }`}
              placeholder="e.g., UI Design & Mockups"
              value={newMilestone.title}
              onChange={(e) => handleMilestoneChange("title", e.target.value)}
            />
            {touched.title && errors.title && (
              <span className="block text-xs text-status-err mt-1.5">
                {errors.title}
              </span>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-ink-secondary mb-1.5">
              Description
            </label>
            <textarea
              className={`${inputBase} min-h-[100px] resize-y`}
              placeholder="Describe what will be delivered in this milestone..."
              value={newMilestone.description}
              onChange={(e) =>
                handleMilestoneChange("description", e.target.value)
              }
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-ink-secondary mb-1.5">
              Amount (₹) <span className="text-status-err">*</span>
            </label>
            <input
              type="number"
              className={`${inputBase} ${
                touched.amount && errors.amount ? inputErr : ""
              }`}
              placeholder="5000"
              value={newMilestone.amount}
              onChange={(e) => handleMilestoneChange("amount", e.target.value)}
            />
            {touched.amount && errors.amount && (
              <span className="block text-xs text-status-err mt-1.5">
                {errors.amount}
              </span>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-ink-secondary mb-1.5">
              Due Date <span className="text-status-err">*</span>
            </label>
            <input
              type="date"
              className={`${inputBase} ${
                touched.dueDate && errors.dueDate ? inputErr : ""
              }`}
              value={newMilestone.dueDate}
              onChange={(e) => handleMilestoneChange("dueDate", e.target.value)}
            />
            {touched.dueDate && errors.dueDate && (
              <span className="block text-xs text-status-err mt-1.5">
                {errors.dueDate}
              </span>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-ink-secondary mb-1.5">
              Deliverables
            </label>
            <textarea
              className={`${inputBase} min-h-[80px] resize-y`}
              placeholder="List deliverables (comma-separated)..."
              value={newMilestone.deliverables}
              onChange={(e) =>
                handleMilestoneChange("deliverables", e.target.value)
              }
            />
          </div>
        </div>

        <button
          onClick={handleAddMilestone}
          className="w-full mt-6 px-6 py-3 rounded-full bg-loud hover:bg-loud-hover text-loud-ink font-semibold text-sm transition-colors"
        >
          + Add Milestone
        </button>
      </div>

      {errors.milestones && (
        <div className="px-4 py-3 rounded-xl bg-status-err-bg border border-status-err/40 text-status-err text-sm font-medium">
          ✕ {errors.milestones}
        </div>
      )}

      {errors.amount && (
        <div className="px-4 py-3 rounded-xl bg-status-err-bg border border-status-err/40 text-status-err text-sm font-medium">
          ✕ {errors.amount}
        </div>
      )}

      {milestones.length > 0 && (
        <div className="bg-main-alt border border-line rounded-2xl p-6">
          <div className="mb-5 pb-3 border-b border-line">
            <h3 className="text-lg font-semibold text-ink-main">
              📋 Your Milestones ({milestones.length})
            </h3>
            <p className="text-sm text-ink-muted mt-1">
              Review and manage all project milestones
            </p>
          </div>

          <div className="space-y-4">
            {milestones.map((milestone, index) => (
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
                  <button
                    onClick={() => handleRemoveMilestone(milestone.id)}
                    className="self-start px-3.5 py-1.5 rounded-full bg-status-err-bg hover:bg-status-err text-status-err hover:text-white border border-status-err/30 text-xs font-medium transition-colors"
                  >
                    Delete
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4 pt-4 border-t border-line">
                  <div>
                    <small className="text-xs text-ink-muted">Amount</small>
                    <p className="text-base font-semibold text-loud mt-1">
                      ₹{milestone.amount.toFixed(2)}
                    </p>
                  </div>
                  <div>
                    <small className="text-xs text-ink-muted">Due Date</small>
                    <p className="text-base font-semibold text-ink-main mt-1">
                      {new Date(milestone.dueDate).toLocaleDateString("en-IN")}
                    </p>
                  </div>
                  {milestone.deliverables && (
                    <div>
                      <small className="text-xs text-ink-muted">
                        Deliverables
                      </small>
                      <p className="text-sm text-ink-secondary mt-1">
                        {milestone.deliverables.substring(0, 50)}...
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-5 rounded-xl bg-loud-soft border border-loud-border grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <small className="text-xs font-medium text-ink-secondary">
                Total Milestone Amount
              </small>
              <p className="text-2xl font-bold text-loud mt-1">
                ₹{totalMilestoneAmount.toFixed(2)}
              </p>
            </div>
            {formData.totalProjectCost && (
              <div>
                <small className="text-xs font-medium text-ink-secondary">
                  Total Project Cost
                </small>
                <p className="text-2xl font-bold text-status-ok mt-1">
                  ₹{parseFloat(formData.totalProjectCost).toFixed(2)}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
