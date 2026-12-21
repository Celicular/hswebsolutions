'use client';
import { useState } from 'react';

export default function BudgetTimeline({ formData, updateFields }) {
  const [errors, setErrors] = useState({
    budget: '',
    timeline: '',
  });

  const handleBlur = (field) => {
    const newErrors = { ...errors };

    if (field === 'budget' && !formData.budget) {
      newErrors.budget = 'Budget range is required';
    } else if (field === 'budget') {
      newErrors.budget = '';
    }

    if (field === 'timeline' && !formData.timeline) {
      newErrors.timeline = 'Timeline is required';
    } else if (field === 'timeline') {
      newErrors.timeline = '';
    }

    setErrors(newErrors);
  };

  const fieldClass =
    'w-full rounded-xl bg-recessed border border-line-strong px-4 py-3 text-sm text-ink-main placeholder:text-ink-muted outline-none transition-colors focus:border-loud';
  const labelClass = 'block text-sm font-medium text-ink-main mb-2';

  return (
    <div className="space-y-5">
      <h2 className="font-display text-2xl font-bold text-ink-main mb-6">Budget &amp; Timeline</h2>

      <div>
        <label htmlFor="budget" className={labelClass}>
          What is your budget range? <span className="text-status-err">*</span>
        </label>
        <select
          id="budget"
          className={`${fieldClass} ${errors.budget ? 'border-status-err' : ''}`}
          value={formData.budget}
          onChange={(e) => updateFields({ budget: e.target.value })}
          onBlur={() => handleBlur('budget')}
          required
        >
          <option value="">Select a budget range</option>
          <option value="under50k">Under ₹50,000</option>
          <option value="50k-1l">₹50,000 - ₹1,00,000</option>
          <option value="1l-3l">₹1,00,000 - ₹3,00,000</option>
          <option value="3l-5l">₹3,00,000 - ₹5,00,000</option>
          <option value="5l-10l">₹5,00,000 - ₹10,00,000</option>
          <option value="10l+">Above ₹10,00,000</option>
          <option value="undecided">Undecided / Need Consultation</option>
        </select>
        {errors.budget && <div className="mt-1.5 text-xs text-status-err">{errors.budget}</div>}
      </div>

      <div>
        <label htmlFor="timeline" className={labelClass}>
          What is your expected timeline? <span className="text-status-err">*</span>
        </label>
        <select
          id="timeline"
          className={`${fieldClass} ${errors.timeline ? 'border-status-err' : ''}`}
          value={formData.timeline}
          onChange={(e) => updateFields({ timeline: e.target.value })}
          onBlur={() => handleBlur('timeline')}
          required
        >
          <option value="">Select a timeline</option>
          <option value="asap">As soon as possible</option>
          <option value="1month">Within 1 month</option>
          <option value="1-3months">1-3 months</option>
          <option value="3-6months">3-6 months</option>
          <option value="6months+">More than 6 months</option>
          <option value="flexible">Flexible</option>
        </select>
        {errors.timeline && <div className="mt-1.5 text-xs text-status-err">{errors.timeline}</div>}
      </div>

      <div>
        <label htmlFor="additionalInfo" className={labelClass}>
          Additional Information (Optional)
        </label>
        <textarea
          id="additionalInfo"
          className={`${fieldClass} min-h-[120px] resize-y`}
          value={formData.additionalInfo}
          onChange={(e) => updateFields({ additionalInfo: e.target.value })}
          placeholder="Is there anything else you'd like to tell us about your project?"
          rows={4}
        />
      </div>
    </div>
  );
}
