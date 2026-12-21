'use client';
import { useState, useEffect } from 'react';

export default function BasicInfo({ formData, updateFields }) {
  const [errors, setErrors] = useState({
    name: '',
    email: '',
    phone: '',
  });

  useEffect(() => {
    if (!formData.socialHandles || formData.socialHandles.length === 0) {
      updateFields({ socialHandles: [{ platform: '', handle: '' }] });
    }
  }, []);

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone) => {
    const phoneRegex = /^\d{10}$/;
    return phoneRegex.test(phone.replace(/\D/g, ''));
  };

  const handleBlur = (field) => {
    const newErrors = { ...errors };

    if (field === 'name' && !formData.name) {
      newErrors.name = 'Name is required';
    } else if (field === 'name') {
      newErrors.name = '';
    }

    if (field === 'email') {
      if (!formData.email) {
        newErrors.email = 'Email is required';
      } else if (!validateEmail(formData.email)) {
        newErrors.email = 'Please enter a valid email';
      } else {
        newErrors.email = '';
      }
    }

    if (field === 'phone') {
      if (formData.phone && !validatePhone(formData.phone)) {
        newErrors.phone = 'Please enter a valid 10-digit mobile number';
      } else {
        newErrors.phone = '';
      }
    }

    setErrors(newErrors);
  };

  const formatPhoneNumber = (value) => {
    const phone = value.replace(/\D/g, '');

    if (phone.length <= 5) return phone;
    if (phone.length <= 10) return `${phone.slice(0, 5)}-${phone.slice(5)}`;
    return `${phone.slice(0, 5)}-${phone.slice(5, 10)}`;
  };

  const handlePhoneChange = (e) => {
    const formattedPhone = formatPhoneNumber(e.target.value);
    updateFields({ phone: formattedPhone });
  };

  const socialPlatforms = [
    { value: '', label: 'Select platform' },
    { value: 'instagram', label: 'Instagram' },
    { value: 'facebook', label: 'Facebook' },
    { value: 'twitter', label: 'Twitter' },
    { value: 'linkedin', label: 'LinkedIn' },
    { value: 'youtube', label: 'YouTube' },
    { value: 'tiktok', label: 'TikTok' },
    { value: 'pinterest', label: 'Pinterest' },
    { value: 'other', label: 'Other' }
  ];

  const addSocialHandle = () => {
    const updatedSocialHandles = [...formData.socialHandles, { platform: '', handle: '' }];
    updateFields({ socialHandles: updatedSocialHandles });
  };

  const removeSocialHandle = (index) => {
    const updatedSocialHandles = formData.socialHandles.filter((_, i) => i !== index);
    updateFields({ socialHandles: updatedSocialHandles });
  };

  const updateSocialHandle = (index, field, value) => {
    const updatedSocialHandles = [...formData.socialHandles];
    updatedSocialHandles[index] = {
      ...updatedSocialHandles[index],
      [field]: value
    };
    updateFields({ socialHandles: updatedSocialHandles });
  };

  const fieldClass =
    'w-full rounded-xl bg-recessed border border-line-strong px-4 py-3 text-sm text-ink-main placeholder:text-ink-muted outline-none transition-colors focus:border-loud';
  const labelClass = 'block text-sm font-medium text-ink-main mb-2';

  return (
    <div className="space-y-5">
      <h2 className="font-display text-2xl font-bold text-ink-main mb-6">Tell us about yourself</h2>

      <div>
        <label htmlFor="name" className={labelClass}>
          Your Name <span className="text-status-err">*</span>
        </label>
        <input
          type="text"
          id="name"
          className={`${fieldClass} ${errors.name ? 'border-status-err' : ''}`}
          value={formData.name || ''}
          onChange={(e) => updateFields({ name: e.target.value })}
          onBlur={() => handleBlur('name')}
          placeholder="Your name"
          required
        />
        {errors.name && <div className="mt-1.5 text-xs text-status-err">{errors.name}</div>}
      </div>

      <div>
        <label htmlFor="businessName" className={labelClass}>
          Business Name <span className="text-status-err">*</span>
        </label>
        <input
          type="text"
          id="businessName"
          className={fieldClass}
          value={formData.businessName || ''}
          onChange={(e) => updateFields({ businessName: e.target.value })}
          placeholder="Your business name"
          required
        />
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>
          Email <span className="text-status-err">*</span>
        </label>
        <input
          type="email"
          id="email"
          className={`${fieldClass} ${errors.email ? 'border-status-err' : ''}`}
          value={formData.email || ''}
          onChange={(e) => updateFields({ email: e.target.value })}
          onBlur={() => handleBlur('email')}
          placeholder="your@email.com"
          required
        />
        {errors.email && <div className="mt-1.5 text-xs text-status-err">{errors.email}</div>}
      </div>

      <div>
        <label htmlFor="phone" className={labelClass}>
          Mobile Number <span className="text-status-err">*</span>
        </label>
        <input
          type="tel"
          id="phone"
          className={`${fieldClass} ${errors.phone ? 'border-status-err' : ''}`}
          value={formData.phone || ''}
          onChange={handlePhoneChange}
          onBlur={() => handleBlur('phone')}
          placeholder="9876512345"
        />
        {errors.phone && <div className="mt-1.5 text-xs text-status-err">{errors.phone}</div>}
      </div>

      <div>
        <label htmlFor="oldWebsite" className={labelClass}>
          Old Website URL (Optional)
        </label>
        <input
          type="url"
          id="oldWebsite"
          className={fieldClass}
          value={formData.oldWebsite || ''}
          onChange={(e) => updateFields({ oldWebsite: e.target.value })}
          placeholder="https://youroldwebsite.com"
        />
      </div>

      <div>
        <label className={labelClass}>
          Social Media Handles (Optional)
        </label>

        <div className="space-y-3">
          {formData.socialHandles && formData.socialHandles.map((social, index) => (
            <div key={index} className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
              <div className="sm:w-44 shrink-0">
                <select
                  className={fieldClass}
                  value={social.platform}
                  onChange={(e) => updateSocialHandle(index, 'platform', e.target.value)}
                >
                  {socialPlatforms.map(platform => (
                    <option key={platform.value} value={platform.value}>
                      {platform.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex-1 min-w-0">
                <input
                  type="text"
                  className={fieldClass}
                  value={social.handle}
                  onChange={(e) => updateSocialHandle(index, 'handle', e.target.value)}
                  placeholder="@username or profile URL"
                />
              </div>

              {index > 0 && (
                <button
                  type="button"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-status-err-bg border border-status-err text-status-err text-sm font-semibold transition-opacity hover:opacity-80 self-end sm:self-center"
                  onClick={() => removeSocialHandle(index)}
                  aria-label="Remove social handle"
                >
                  ✕
                </button>
              )}
            </div>
          ))}
        </div>

        <button
          type="button"
          className="mt-3 inline-flex items-center rounded-full border border-loud-border bg-loud-soft px-4 py-2 text-xs font-semibold text-loud transition-colors hover:bg-loud hover:text-loud-ink"
          onClick={addSocialHandle}
        >
          + Add Another Social Handle
        </button>
      </div>
    </div>
  );
}
