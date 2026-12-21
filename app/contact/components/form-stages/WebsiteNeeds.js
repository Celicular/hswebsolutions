'use client';
import { useState } from 'react';

export default function WebsiteNeeds({ formData, updateFields }) {
  const [errors, setErrors] = useState({
    websiteDesignApproach: '',
    pageCount: '',
    websiteDescription: '',
  });

  const handleBlur = (field) => {
    const newErrors = { ...errors };

    if (field === 'websiteDesignApproach' && !formData.websiteDesignApproach) {
      newErrors.websiteDesignApproach = 'Website design approach is required';
    } else if (field === 'websiteDesignApproach') {
      newErrors.websiteDesignApproach = '';
    }

    if (field === 'pageCount' && !formData.pageCount) {
      newErrors.pageCount = 'Page count is required';
    } else if (field === 'pageCount') {
      newErrors.pageCount = '';
    }

    if (field === 'websiteDescription' && !formData.websiteDescription) {
      newErrors.websiteDescription = 'Website description is required';
    } else if (field === 'websiteDescription') {
      newErrors.websiteDescription = '';
    }

    setErrors(newErrors);
  };

  const fieldClass =
    'w-full rounded-xl bg-recessed border border-line-strong px-4 py-3 text-sm text-ink-main placeholder:text-ink-muted outline-none transition-colors focus:border-loud';
  const labelClass = 'block text-sm font-medium text-ink-main mb-2';
  const checkItemClass =
    'flex items-center gap-2.5 rounded-xl bg-recessed border border-line px-4 py-3 text-sm text-ink-main transition-colors hover:border-loud-border';

  return (
    <div className="space-y-5">
      <h2 className="font-display text-2xl font-bold text-ink-main mb-6">Website Needs</h2>

      <div>
        <label htmlFor="websiteDesignApproach" className={labelClass}>
          Website Design Approach <span className="text-status-err">*</span>
        </label>
        <select
          id="websiteDesignApproach"
          className={`${fieldClass} ${errors.websiteDesignApproach ? 'border-status-err' : ''}`}
          value={formData.websiteDesignApproach || ''}
          onChange={(e) => updateFields({ websiteDesignApproach: e.target.value })}
          onBlur={() => handleBlur('websiteDesignApproach')}
          required
        >
          <option value="">Select an approach</option>
          <option value="portfolio">Portfolio</option>
          <option value="blog">Blog</option>
          <option value="ecommerce">E-commerce</option>
          <option value="business">Business/Corporate</option>
          <option value="saas">SaaS/Web Application</option>
          <option value="nonprofit">Non-profit/Organization</option>
          <option value="educational">Educational</option>
          <option value="other">Other</option>
        </select>
        {errors.websiteDesignApproach && <div className="mt-1.5 text-xs text-status-err">{errors.websiteDesignApproach}</div>}
      </div>

      <div>
        <label htmlFor="pageCount" className={labelClass}>
          Approximate Page Count <span className="text-status-err">*</span>
        </label>
        <select
          id="pageCount"
          className={`${fieldClass} ${errors.pageCount ? 'border-status-err' : ''}`}
          value={formData.pageCount || ''}
          onChange={(e) => updateFields({ pageCount: e.target.value })}
          onBlur={() => handleBlur('pageCount')}
          required
        >
          <option value="">Select page count</option>
          <option value="1-5">1-5 pages (Basic)</option>
          <option value="6-10">6-10 pages (Standard)</option>
          <option value="11-20">11-20 pages (Advanced)</option>
          <option value="20+">20+ pages (Enterprise)</option>
          <option value="unknown">Not sure yet</option>
        </select>
        {errors.pageCount && <div className="mt-1.5 text-xs text-status-err">{errors.pageCount}</div>}
      </div>

      <div className={checkItemClass}>
        <input
          type="checkbox"
          id="mobileFirst"
          checked={formData.mobileFirst || false}
          onChange={(e) => updateFields({ mobileFirst: e.target.checked })}
          className="h-4 w-4 accent-loud cursor-pointer"
        />
        <label htmlFor="mobileFirst" className="cursor-pointer select-none flex-1">
          Mobile First Design
          <span
            className="ml-1.5 inline-block cursor-help text-ink-muted hover:text-loud transition-colors"
            title="A design approach that prioritizes mobile devices first, then scales up to larger screens"
          >
            ⓘ
          </span>
        </label>
      </div>

      <div>
        <label htmlFor="websiteDescription" className={labelClass}>
          Website Description <span className="text-status-err">*</span>
        </label>
        <textarea
          id="websiteDescription"
          className={`${fieldClass} min-h-[130px] resize-y ${errors.websiteDescription ? 'border-status-err' : ''}`}
          value={formData.websiteDescription || ''}
          onChange={(e) => updateFields({ websiteDescription: e.target.value })}
          onBlur={() => handleBlur('websiteDescription')}
          placeholder="Please describe your website needs, including target audience, main goals, and key features."
          rows={5}
          required
        />
        {errors.websiteDescription && <div className="mt-1.5 text-xs text-status-err">{errors.websiteDescription}</div>}
      </div>

      <div className={checkItemClass}>
        <input
          type="checkbox"
          id="convertOldWebsite"
          checked={formData.convertOldWebsite || false}
          onChange={(e) => updateFields({ convertOldWebsite: e.target.checked })}
          className="h-4 w-4 accent-loud cursor-pointer"
        />
        <label htmlFor="convertOldWebsite" className="cursor-pointer select-none flex-1">
          Convert Old Website (use content from existing site)
        </label>
      </div>
    </div>
  );
}
