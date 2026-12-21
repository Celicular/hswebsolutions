'use client';

import { useState } from 'react';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validateForm = () => {
    const errors = {};

    if (!formData.name.trim()) {
      errors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Email address is invalid';
    }

    if (formData.phone && !/^[0-9+\-()\s]*$/.test(formData.phone)) {
      errors.phone = 'Phone number is invalid';
    }

    if (!formData.subject.trim()) {
      errors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      errors.message = 'Message is required';
    } else if (formData.message.trim().length < 20) {
      errors.message = 'Message should be at least 20 characters';
    }

    return errors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (formErrors[name]) {
      setFormErrors({ ...formErrors, [name]: undefined });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));

      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });

      setSubmitSuccess(true);
      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (error) {
      console.error('Error submitting form:', error);
      setFormErrors({ submit: 'Failed to submit form. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    'w-full rounded-xl bg-recessed border border-line-strong px-4 py-3 text-sm text-ink-main placeholder:text-ink-muted outline-none transition-colors focus:border-loud';

  return (
    <div className="rounded-2xl bg-accent border border-line p-6 sm:p-8 shadow-soft">
      <h2 className="font-display text-2xl font-bold text-ink-main mb-6">Send Us a Message</h2>

      {submitSuccess && (
        <div className="mb-6 rounded-xl bg-loud-soft border border-loud-border px-4 py-3.5 text-sm font-medium text-status-ok">
          <p>Your message has been sent successfully! We&apos;ll get back to you soon.</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-ink-main mb-2">
            Your Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={`${inputClass} ${formErrors.name ? 'border-status-err' : ''}`}
            placeholder="Enter your full name"
          />
          {formErrors.name && <div className="mt-1.5 text-xs text-status-err">{formErrors.name}</div>}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-ink-main mb-2">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`${inputClass} ${formErrors.email ? 'border-status-err' : ''}`}
            placeholder="Enter your email address"
          />
          {formErrors.email && <div className="mt-1.5 text-xs text-status-err">{formErrors.email}</div>}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-ink-main mb-2">
            Phone Number (optional)
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className={`${inputClass} ${formErrors.phone ? 'border-status-err' : ''}`}
            placeholder="Enter your phone number"
          />
          {formErrors.phone && <div className="mt-1.5 text-xs text-status-err">{formErrors.phone}</div>}
        </div>

        <div>
          <label htmlFor="subject" className="block text-sm font-medium text-ink-main mb-2">
            Subject
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            className={`${inputClass} ${formErrors.subject ? 'border-status-err' : ''}`}
            placeholder="What is this regarding?"
          />
          {formErrors.subject && <div className="mt-1.5 text-xs text-status-err">{formErrors.subject}</div>}
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-ink-main mb-2">
            Your Message
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            className={`${inputClass} min-h-[130px] resize-y ${formErrors.message ? 'border-status-err' : ''}`}
            placeholder="How can we help you?"
            rows="5"
          />
          {formErrors.message && <div className="mt-1.5 text-xs text-status-err">{formErrors.message}</div>}
        </div>

        {formErrors.submit && (
          <div className="rounded-xl bg-status-err-bg border border-status-err px-4 py-3 text-xs text-status-err">
            {formErrors.submit}
          </div>
        )}

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-loud px-7 py-3 text-sm font-semibold text-loud-ink transition-colors hover:bg-loud-hover disabled:opacity-60 disabled:pointer-events-none"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Sending...' : 'Send Message'}
          {!isSubmitting && (
            <span className="inline-flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </span>
          )}
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
