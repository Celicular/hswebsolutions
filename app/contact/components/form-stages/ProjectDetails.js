'use client';
import { useState } from 'react';

export default function ProjectDetails({ formData, updateFields }) {
  const [errors, setErrors] = useState({
    serviceType: '',
    projectDescription: '',
  });

  const handleBlur = (field) => {
    const newErrors = { ...errors };

    if (field === 'serviceType' && !formData.serviceType) {
      newErrors.serviceType = 'Service type is required';
    } else if (field === 'serviceType') {
      newErrors.serviceType = '';
    }

    if (field === 'projectDescription' && !formData.projectDescription) {
      newErrors.projectDescription = 'Project description is required';
    } else if (field === 'projectDescription') {
      newErrors.projectDescription = '';
    }

    setErrors(newErrors);
  };

  const fieldClass =
    'w-full rounded-xl bg-recessed border border-line-strong px-4 py-3 text-sm text-ink-main placeholder:text-ink-muted outline-none transition-colors focus:border-loud';
  const labelClass = 'block text-sm font-medium text-ink-main mb-2';

  return (
    <div className="space-y-5">
      <h2 className="font-display text-2xl font-bold text-ink-main mb-6">Tell us about your project</h2>

      <div>
        <label htmlFor="serviceType" className={labelClass}>
          What type of service do you need? <span className="text-status-err">*</span>
        </label>
        <select
          id="serviceType"
          className={`${fieldClass} ${errors.serviceType ? 'border-status-err' : ''}`}
          value={formData.serviceType}
          onChange={(e) => updateFields({ serviceType: e.target.value })}
          onBlur={() => handleBlur('serviceType')}
          required
        >
          <option value="">Select a service</option>
          <option value="website">Website Development</option>
          <option value="webapp">Web Application</option>
          <option value="mobileapp">Mobile Application</option>
          <option value="ecommerce">E-commerce Website</option>
          <option value="design">UI/UX Design</option>
          <option value="maintenance">Website Maintenance</option>
          <option value="other">Other</option>
        </select>
        {errors.serviceType && <div className="mt-1.5 text-xs text-status-err">{errors.serviceType}</div>}
      </div>

      <div>
        <label htmlFor="projectDescription" className={labelClass}>
          Project Description <span className="text-status-err">*</span>
        </label>
        <textarea
          id="projectDescription"
          className={`${fieldClass} min-h-[130px] resize-y ${errors.projectDescription ? 'border-status-err' : ''}`}
          value={formData.projectDescription}
          onChange={(e) => updateFields({ projectDescription: e.target.value })}
          onBlur={() => handleBlur('projectDescription')}
          placeholder="Please provide details about your project, including goals, expectations, and any specific features you need."
          required
          rows={5}
        />
        {errors.projectDescription && <div className="mt-1.5 text-xs text-status-err">{errors.projectDescription}</div>}
      </div>
    </div>
  );
}
