'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LoadingSpinner from './LoadingSpinner';
import BasicInfo from './form-stages/BasicInfo';
import WebsiteNeeds from './form-stages/WebsiteNeeds';
import TechnicalChoices from './form-stages/TechnicalChoices';
import BudgetTimeline from './form-stages/BudgetTimeline';
import ReviewForm from './form-stages/ReviewForm';

const MultiStageEstimateForm = ({ initialData }) => {
  const [currentStage, setCurrentStage] = useState(1);
  const formContainerRef = useRef(null);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const checkTheme = () => {
      const isDarkMode = document.documentElement.classList.contains('dark-mode') ||
        window.matchMedia('(prefers-color-scheme: dark)').matches;

      if (formContainerRef.current) {
        formContainerRef.current.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
      }
      return isDarkMode;
    };

    checkTheme();

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'class') {
          checkTheme();
        }
      });
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e) => {
      if (formContainerRef.current && !document.documentElement.classList.contains('dark-mode') && !document.documentElement.classList.contains('light-mode')) {
        formContainerRef.current.setAttribute(
          'data-theme',
          e.matches ? 'dark' : 'light'
        );
      }
    };

    mediaQuery.addEventListener('change', handleChange);

    return () => {
      observer.disconnect();
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    businessName: '',
    email: '',
    phone: '',
    oldWebsite: '',
    socialHandles: [{ platform: '', handle: '' }],
    websiteDesignApproach: '',
    pageCount: '',
    mobileFirst: true,
    websiteDescription: '',
    convertOldWebsite: false,
    frontendStack: [],
    backend: '',
    database: '',
    integrations: [],
    paymentGateway: {
      enabled: false,
      gateway: ''
    },
    googleAds: {
      runAds: false,
      budget: '',
      keywords: '',
      campaignType: '',
      locationTargeting: '',
      hasAccount: false,
      needManagement: false
    },
    deliveryTimeframe: '',
    budget: '',
    timeline: '',
    additionalInfo: ''
  });

  useEffect(() => {
    if (initialData) {
      setFormData(prevData => ({
        ...prevData,
        name: initialData.name || prevData.name,
        email: initialData.email || prevData.email,
        phone: initialData.mobile || prevData.phone
      }));
    }
  }, [initialData]);

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const totalStages = 5;

  const updateFields = (data) => {
    setFormData({ ...formData, ...data });
  };

  const validateStage = (stage) => {
    const newErrors = {};
    let isValid = true;

    if (stage === 1) {
      if (!formData.name.trim()) {
        newErrors.name = 'Name is required';
        isValid = false;
      }

      if (!formData.email.trim()) {
        newErrors.email = 'Email is required';
        isValid = false;
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = 'Invalid email format';
        isValid = false;
      }

      if (!formData.phone.trim()) {
        newErrors.phone = 'Mobile number is required';
        isValid = false;
      }
    } else if (stage === 2) {
      if (!formData.websiteDesignApproach) {
        newErrors.websiteDesignApproach = 'Website design approach is required';
        isValid = false;
      }

      if (!formData.pageCount) {
        newErrors.pageCount = 'Page count is required';
        isValid = false;
      }

      if (!formData.websiteDescription?.trim()) {
        newErrors.websiteDescription = 'Website description is required';
        isValid = false;
      }
    } else if (stage === 3) {
      if (!formData.frontendStack || formData.frontendStack.length === 0) {
        newErrors.frontendStack = 'Please select at least one frontend technology';
        isValid = false;
      }

      if (!formData.backend) {
        newErrors.backend = 'Backend technology is required';
        isValid = false;
      }

      if (!formData.database) {
        newErrors.database = 'Database selection is required';
        isValid = false;
      }

      if (!formData.deliveryTimeframe) {
        newErrors.deliveryTimeframe = 'Delivery timeframe is required';
        isValid = false;
      }
    } else if (stage === 4) {
      if (!formData.budget) {
        newErrors.budget = 'Budget range is required';
        isValid = false;
      }

      if (!formData.timeline) {
        newErrors.timeline = 'Timeline is required';
        isValid = false;
      }
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleNext = () => {
    if (validateStage(currentStage)) {
      setDirection(1);
      if (currentStage < totalStages) {
        setCurrentStage(currentStage + 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        handleSubmit();
      }
    }
  };

  const handlePrevious = () => {
    setDirection(-1);
    if (currentStage > 1) {
      setCurrentStage(currentStage - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmit = async () => {
    setLoading(true);

    try {
      console.log('Sending estimate data to API:', formData);

      const response = await fetch('/api/submit-estimate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      console.log('API response:', result);

      if (!response.ok) {
        throw new Error(result.message || 'Failed to submit form');
      }

      setSubmitted(true);
    } catch (error) {
      console.error('Error submitting form:', error);
      setErrors({ submit: 'Failed to submit form. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="w-full" ref={formContainerRef}>
        <div className="rounded-2xl bg-recessed border border-line p-10 text-center">
          <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-loud-soft border border-loud-border text-2xl font-bold text-status-ok">
            ✓
          </div>
          <h2 className="font-display text-2xl font-bold text-ink-main mb-2">Thank You!</h2>
          <p className="text-sm text-ink-secondary leading-relaxed">
            Your estimate request has been submitted successfully. We&apos;ll get back to you within 24-48 hours.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full" ref={formContainerRef} data-theme="dark">
      <div className="mb-8 flex items-start justify-between gap-2 overflow-x-auto pb-2">
        {[1, 2, 3, 4, 5].map((step) => {
          const isActive = currentStage === step;
          const isCompleted = currentStage > step;
          return (
            <div key={step} className="flex flex-1 min-w-[72px] flex-col items-center text-center gap-2">
              <div
                className={`inline-flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold border transition-colors ${
                  isCompleted
                    ? 'bg-status-ok border-status-ok text-white'
                    : isActive
                      ? 'bg-loud border-loud text-loud-ink'
                      : 'bg-recessed border-line-strong text-ink-muted'
                }`}
              >
                {isCompleted ? '✓' : step}
              </div>
              <div
                className={`text-xs font-medium leading-tight ${
                  isActive
                    ? 'text-loud'
                    : isCompleted
                      ? 'text-ink-main'
                      : 'text-ink-muted'
                }`}
              >
                {step === 1 ? 'Basic Info' :
                  step === 2 ? 'Website Needs' :
                    step === 3 ? 'Technical Choices' :
                      step === 4 ? 'Budget & Timeline' : 'Review'}
              </div>
            </div>
          );
        })}
      </div>

      <form onSubmit={(e) => {
        e.preventDefault();
        if (currentStage === 5) {
          handleSubmit();
        } else {
          handleNext();
        }
      }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStage}
            initial={{ opacity: 0, x: direction * 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -50 }}
            transition={{ duration: 0.3 }}
          >
            {currentStage === 1 && (
              <BasicInfo
                formData={formData}
                updateFields={updateFields}
              />
            )}

            {currentStage === 2 && (
              <WebsiteNeeds
                formData={formData}
                updateFields={updateFields}
              />
            )}

            {currentStage === 3 && (
              <TechnicalChoices
                formData={formData}
                updateFields={updateFields}
              />
            )}

            {currentStage === 4 && (
              <BudgetTimeline
                formData={formData}
                updateFields={updateFields}
              />
            )}

            {currentStage === 5 && (
              <ReviewForm formData={formData} />
            )}
          </motion.div>
        </AnimatePresence>

        {Object.keys(errors).length > 0 && (
          <div className="mt-6 rounded-xl bg-status-err-bg border border-status-err px-4 py-3 text-sm text-status-err">
            {Object.values(errors)[0]}
          </div>
        )}

        <div className="mt-8 pt-6 border-t border-line flex items-center justify-between gap-4">
          {currentStage > 1 ? (
            <button
              type="button"
              className="rounded-full border border-line-strong bg-recessed px-6 py-2.5 text-sm font-semibold text-ink-main transition-colors hover:border-loud hover:text-loud"
              onClick={handlePrevious}
            >
              Previous
            </button>
          ) : (
            <div />
          )}

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full bg-loud px-7 py-2.5 text-sm font-semibold text-loud-ink transition-colors hover:bg-loud-hover disabled:opacity-60 disabled:pointer-events-none"
            onClick={currentStage < 5 ? handleNext : handleSubmit}
            disabled={loading}
          >
            {currentStage < 5 ? "Next" : loading ?
              <span className="inline-flex items-center gap-2">Submitting<LoadingSpinner /></span> : "Submit Request"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default MultiStageEstimateForm;
