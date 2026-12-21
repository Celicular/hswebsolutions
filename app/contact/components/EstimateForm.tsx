'use client';

import React, { useState } from 'react';
import BasicInfo from './form-stages/BasicInfo';
import ProjectDetails from './form-stages/ProjectDetails';
import BudgetTimeline from './form-stages/BudgetTimeline';
import ReviewForm from './form-stages/ReviewForm';

const INITIAL_FORM_DATA = {
  name: '',
  email: '',
  phone: '',
  companyName: '',
  serviceType: '',
  projectDescription: '',
  budget: '',
  timeline: '',
  additionalInfo: ''
};

const FormStage = {
  BASIC_INFO: 0,
  PROJECT_DETAILS: 1,
  BUDGET_TIMELINE: 2,
  REVIEW: 3,
  THANK_YOU: 4
};

export default function EstimateForm() {
  const [currentStage, setCurrentStage] = useState(FormStage.BASIC_INFO);
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateFields = (fields: any) => {
    setFormData(prev => ({ ...prev, ...fields }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (currentStage === FormStage.REVIEW) {
      setIsSubmitting(true);

      try {
        const response = await fetch('/api/submit-estimate', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        });

        if (response.ok) {
          setCurrentStage(FormStage.THANK_YOU);
        } else {
          console.error('Form submission failed');
        }
      } catch (error) {
        console.error('Error submitting form:', error);
      } finally {
        setIsSubmitting(false);
      }
    } else {
      setCurrentStage(prev => prev + 1);
    }
  };

  const handleBack = () => {
    setCurrentStage(prev => prev - 1);
  };

  const canProceed = () => {
    switch (currentStage) {
      case FormStage.BASIC_INFO:
        return formData.name && formData.email && formData.phone;
      case FormStage.PROJECT_DETAILS:
        return formData.serviceType && formData.projectDescription;
      case FormStage.BUDGET_TIMELINE:
        return formData.budget && formData.timeline;
      default:
        return true;
    }
  };

  const renderStageContent = () => {
    switch (currentStage) {
      case FormStage.BASIC_INFO:
        return <BasicInfo formData={formData} updateFields={updateFields} />;
      case FormStage.PROJECT_DETAILS:
        return <ProjectDetails formData={formData} updateFields={updateFields} />;
      case FormStage.BUDGET_TIMELINE:
        return <BudgetTimeline formData={formData} updateFields={updateFields} />;
      case FormStage.REVIEW:
        return <ReviewForm formData={formData} />;
      case FormStage.THANK_YOU:
        return (
          <div className="rounded-2xl bg-recessed border border-line p-10 text-center">
            <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-loud-soft border border-loud-border text-2xl font-bold text-status-ok">
              ✓
            </div>
            <h2 className="font-display text-2xl font-bold text-ink-main mb-2">Thank You!</h2>
            <p className="text-sm text-ink-secondary">
              Your estimate request has been submitted. We&apos;ll be in touch with you shortly.
            </p>
          </div>
        );
      default:
        return null;
    }
  };

  const renderProgressSteps = () => {
    const steps = [
      { id: FormStage.BASIC_INFO, label: 'Basic Info' },
      { id: FormStage.PROJECT_DETAILS, label: 'Project Details' },
      { id: FormStage.BUDGET_TIMELINE, label: 'Budget & Timeline' },
      { id: FormStage.REVIEW, label: 'Review' }
    ];

    return (
      <div className="mb-8 flex items-start justify-between gap-2 overflow-x-auto pb-2">
        {steps.map(step => {
          const isActive = currentStage === step.id;
          const isCompleted = currentStage > step.id;
          return (
            <div key={step.id} className="flex flex-1 min-w-[76px] flex-col items-center text-center gap-2">
              <div
                className={`inline-flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold border transition-colors ${
                  isCompleted
                    ? 'bg-status-ok border-status-ok text-white'
                    : isActive
                      ? 'bg-loud border-loud text-loud-ink'
                      : 'bg-recessed border-line-strong text-ink-muted'
                }`}
              >
                {isCompleted ? '✓' : step.id + 1}
              </div>
              <span
                className={`text-xs font-medium leading-tight ${
                  isActive
                    ? 'text-loud'
                    : isCompleted
                      ? 'text-ink-main'
                      : 'text-ink-muted'
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="w-full">
      {currentStage !== FormStage.THANK_YOU && renderProgressSteps()}

      <form onSubmit={handleSubmit}>
        {renderStageContent()}

        {currentStage !== FormStage.THANK_YOU && (
          <div className="mt-8 pt-6 border-t border-line flex items-center justify-between gap-4">
            {currentStage > 0 ? (
              <button
                type="button"
                onClick={handleBack}
                className="rounded-full border border-line-strong bg-recessed px-6 py-2.5 text-sm font-semibold text-ink-main transition-colors hover:border-loud hover:text-loud disabled:opacity-50"
                disabled={isSubmitting}
              >
                Back
              </button>
            ) : (
              <div />
            )}

            <button
              type="submit"
              className="rounded-full bg-loud px-7 py-2.5 text-sm font-semibold text-loud-ink transition-colors hover:bg-loud-hover disabled:opacity-50 disabled:pointer-events-none"
              disabled={!canProceed() || isSubmitting}
            >
              {currentStage === FormStage.REVIEW ? 'Submit' : 'Next'}
            </button>
          </div>
        )}
      </form>
    </div>
  );
}
