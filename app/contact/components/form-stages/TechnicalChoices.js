'use client';
import { useState } from 'react';

export default function TechnicalChoices({ formData, updateFields }) {
  const [errors, setErrors] = useState({
    frontendStack: '',
    backend: '',
    database: '',
    deliveryTimeframe: ''
  });

  const handleBlur = (field) => {
    const newErrors = { ...errors };

    if (field === 'frontendStack' && (!formData.frontendStack || formData.frontendStack.length === 0)) {
      newErrors.frontendStack = 'Please select at least one frontend technology';
    } else if (field === 'frontendStack') {
      newErrors.frontendStack = '';
    }

    if (field === 'backend' && !formData.backend) {
      newErrors.backend = 'Backend technology is required';
    } else if (field === 'backend') {
      newErrors.backend = '';
    }

    if (field === 'database' && !formData.database) {
      newErrors.database = 'Database selection is required';
    } else if (field === 'database') {
      newErrors.database = '';
    }

    if (field === 'deliveryTimeframe' && !formData.deliveryTimeframe) {
      newErrors.deliveryTimeframe = 'Delivery timeframe is required';
    } else if (field === 'deliveryTimeframe') {
      newErrors.deliveryTimeframe = '';
    }

    setErrors(newErrors);
  };

  const frontendOptions = [
    { value: 'html', label: 'HTML/CSS/JS' },
    { value: 'react', label: 'React' },
    { value: 'nextjs', label: 'Next.js' },
    { value: 'vue', label: 'Vue.js' },
    { value: 'angular', label: 'Angular' },
    { value: 'wordpress', label: 'WordPress' }
  ];

  const backendOptions = [
    { value: '', label: 'Select backend technology' },
    { value: 'node', label: 'Node.js' },
    { value: 'php', label: 'PHP' },
    { value: 'python', label: 'Python' },
    { value: 'java', label: 'Java' },
    { value: 'ruby', label: 'Ruby' },
    { value: 'dotnet', label: '.NET' },
    { value: 'other', label: 'Other' }
  ];

  const databaseOptions = [
    { value: '', label: 'Select database' },
    { value: 'mysql', label: 'MySQL' },
    { value: 'postgresql', label: 'PostgreSQL' },
    { value: 'mongodb', label: 'MongoDB' },
    { value: 'firebase', label: 'Firebase' },
    { value: 'redis', label: 'Redis' },
    { value: 'dynamodb', label: 'DynamoDB' },
    { value: 'other', label: 'Other' }
  ];

  const integrationOptions = [
    { value: 'ai', label: 'AI/ML' },
    { value: 'delivery', label: 'Delivery Services' },
    { value: 'payment', label: 'Payment APIs' },
    { value: 'social', label: 'Social Media' },
    { value: 'analytics', label: 'Analytics' },
    { value: 'email', label: 'Email Marketing' },
    { value: 'crm', label: 'CRM' }
  ];

  const paymentGateways = [
    { value: '', label: 'Select payment gateway' },
    { value: 'stripe', label: 'Stripe' },
    { value: 'razorpay', label: 'Razorpay' },
    { value: 'paypal', label: 'PayPal' },
    { value: 'square', label: 'Square' },
    { value: 'other', label: 'Other' }
  ];

  const handleFrontendChange = (value) => {
    const updatedStack = formData.frontendStack || [];

    if (updatedStack.includes(value)) {
      updateFields({ frontendStack: updatedStack.filter(item => item !== value) });
    } else {
      updateFields({ frontendStack: [...updatedStack, value] });
    }
  };

  const handleIntegrationsChange = (value) => {
    const updatedIntegrations = formData.integrations || [];

    if (updatedIntegrations.includes(value)) {
      updateFields({ integrations: updatedIntegrations.filter(item => item !== value) });
    } else {
      updateFields({ integrations: [...updatedIntegrations, value] });
    }
  };

  const toggleGoogleAds = (value) => {
    updateFields({
      googleAds: {
        ...formData.googleAds,
        runAds: value
      }
    });
  };

  const fieldClass =
    'w-full rounded-xl bg-recessed border border-line-strong px-4 py-3 text-sm text-ink-main placeholder:text-ink-muted outline-none transition-colors focus:border-loud';
  const labelClass = 'block text-sm font-medium text-ink-main mb-2';
  const checkItemClass =
    'flex items-center gap-2.5 rounded-xl bg-recessed border border-line px-3.5 py-2.5 text-sm text-ink-main transition-colors hover:border-loud-border';

  return (
    <div className="space-y-6">
      <h2 className="font-display text-2xl font-bold text-ink-main">Technical Choices &amp; Extras</h2>

      <div>
        <label className={labelClass}>
          Frontend Stack <span className="text-status-err">*</span>
          <span
            className="ml-1.5 inline-block cursor-help text-ink-muted hover:text-loud transition-colors"
            title="The technologies used for the user interface of your website"
          >
            ⓘ
          </span>
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {frontendOptions.map(option => (
            <div key={option.value} className={checkItemClass}>
              <input
                type="checkbox"
                id={`frontend-${option.value}`}
                checked={formData.frontendStack?.includes(option.value) || false}
                onChange={() => handleFrontendChange(option.value)}
                className="h-4 w-4 accent-loud cursor-pointer"
                onBlur={() => handleBlur('frontendStack')}
              />
              <label htmlFor={`frontend-${option.value}`} className="cursor-pointer select-none flex-1">
                {option.label}
              </label>
            </div>
          ))}
        </div>
        {errors.frontendStack && <div className="mt-1.5 text-xs text-status-err">{errors.frontendStack}</div>}
      </div>

      <div>
        <label htmlFor="backend" className={labelClass}>
          Backend Technology <span className="text-status-err">*</span>
          <span
            className="ml-1.5 inline-block cursor-help text-ink-muted hover:text-loud transition-colors"
            title="The server-side technology that powers your website"
          >
            ⓘ
          </span>
        </label>
        <select
          id="backend"
          className={`${fieldClass} ${errors.backend ? 'border-status-err' : ''}`}
          value={formData.backend || ''}
          onChange={(e) => updateFields({ backend: e.target.value })}
          onBlur={() => handleBlur('backend')}
          required
        >
          {backendOptions.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {errors.backend && <div className="mt-1.5 text-xs text-status-err">{errors.backend}</div>}
      </div>

      <div>
        <label htmlFor="database" className={labelClass}>
          Database <span className="text-status-err">*</span>
          <span
            className="ml-1.5 inline-block cursor-help text-ink-muted hover:text-loud transition-colors"
            title="The database system to store your website's data"
          >
            ⓘ
          </span>
        </label>
        <select
          id="database"
          className={`${fieldClass} ${errors.database ? 'border-status-err' : ''}`}
          value={formData.database || ''}
          onChange={(e) => updateFields({ database: e.target.value })}
          onBlur={() => handleBlur('database')}
          required
        >
          {databaseOptions.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {errors.database && <div className="mt-1.5 text-xs text-status-err">{errors.database}</div>}
      </div>

      <div>
        <label className={labelClass}>Integrations (Optional)</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {integrationOptions.map(option => (
            <div key={option.value} className={checkItemClass}>
              <input
                type="checkbox"
                id={`integration-${option.value}`}
                checked={formData.integrations?.includes(option.value) || false}
                onChange={() => handleIntegrationsChange(option.value)}
                className="h-4 w-4 accent-loud cursor-pointer"
              />
              <label htmlFor={`integration-${option.value}`} className="cursor-pointer select-none flex-1">
                {option.label}
              </label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <label className={labelClass}>Payment Gateway</label>
        <div className={checkItemClass}>
          <input
            type="checkbox"
            id="paymentGatewayEnabled"
            checked={formData.paymentGateway?.enabled || false}
            onChange={(e) => updateFields({
              paymentGateway: {
                ...formData.paymentGateway,
                enabled: e.target.checked
              }
            })}
            className="h-4 w-4 accent-loud cursor-pointer"
          />
          <label htmlFor="paymentGatewayEnabled" className="cursor-pointer select-none flex-1">
            Include Payment Gateway
          </label>
        </div>

        {formData.paymentGateway?.enabled && (
          <div className="mt-3 pl-4 border-l-2 border-loud-border">
            <select
              id="paymentGatewayType"
              className={fieldClass}
              value={formData.paymentGateway?.gateway || ''}
              onChange={(e) => updateFields({
                paymentGateway: {
                  ...formData.paymentGateway,
                  gateway: e.target.value
                }
              })}
            >
              {paymentGateways.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div>
        <label className={labelClass}>Google Ads Preferences</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className={checkItemClass}>
            <input
              type="radio"
              id="adsYes"
              name="runAds"
              checked={formData.googleAds?.runAds === true}
              onChange={() => toggleGoogleAds(true)}
              className="h-4 w-4 accent-loud cursor-pointer"
            />
            <label htmlFor="adsYes" className="cursor-pointer select-none flex-1">
              Yes, I want to run Google Ads
            </label>
          </div>
          <div className={checkItemClass}>
            <input
              type="radio"
              id="adsNo"
              name="runAds"
              checked={formData.googleAds?.runAds === false}
              onChange={() => toggleGoogleAds(false)}
              className="h-4 w-4 accent-loud cursor-pointer"
            />
            <label htmlFor="adsNo" className="cursor-pointer select-none flex-1">
              No, I don&apos;t want to run ads right now
            </label>
          </div>
        </div>

        {formData.googleAds?.runAds && (
          <div className="mt-4 rounded-xl bg-main-alt border border-line p-5 space-y-4">
            <div>
              <label htmlFor="adsBudget" className={labelClass}>Ads Budget</label>
              <select
                id="adsBudget"
                className={fieldClass}
                value={formData.googleAds?.budget || ''}
                onChange={(e) => updateFields({
                  googleAds: {
                    ...formData.googleAds,
                    budget: e.target.value
                  }
                })}
              >
                <option value="">Select budget</option>
                <option value="10k-25k">₹10,000 - ₹25,000 per month</option>
                <option value="25k-50k">₹25,000 - ₹50,000 per month</option>
                <option value="50k-1l">₹50,000 - ₹1,00,000 per month</option>
                <option value="1l-2l">₹1,00,000 - ₹2,00,000 per month</option>
                <option value="2l+">Above ₹2,00,000 per month</option>
                <option value="undecided">Undecided (need consultation)</option>
              </select>
            </div>

            <div>
              <label htmlFor="adsKeywords" className={labelClass}>Keywords (comma separated)</label>
              <input
                type="text"
                id="adsKeywords"
                className={fieldClass}
                value={formData.googleAds?.keywords || ''}
                onChange={(e) => updateFields({
                  googleAds: {
                    ...formData.googleAds,
                    keywords: e.target.value
                  }
                })}
                placeholder="e.g., web design, development, e-commerce"
              />
            </div>

            <div>
              <label htmlFor="adsCampaignType" className={labelClass}>Campaign Type</label>
              <select
                id="adsCampaignType"
                className={fieldClass}
                value={formData.googleAds?.campaignType || ''}
                onChange={(e) => updateFields({
                  googleAds: {
                    ...formData.googleAds,
                    campaignType: e.target.value
                  }
                })}
              >
                <option value="">Select campaign type</option>
                <option value="search">Search Ads</option>
                <option value="display">Display Ads</option>
                <option value="shopping">Shopping Ads</option>
                <option value="video">Video Ads</option>
                <option value="discovery">Discovery Ads</option>
              </select>
            </div>

            <div>
              <label htmlFor="adsLocation" className={labelClass}>Location Targeting</label>
              <input
                type="text"
                id="adsLocation"
                className={fieldClass}
                value={formData.googleAds?.locationTargeting || ''}
                onChange={(e) => updateFields({
                  googleAds: {
                    ...formData.googleAds,
                    locationTargeting: e.target.value
                  }
                })}
                placeholder="e.g., New York, USA"
              />
            </div>

            <div className={checkItemClass}>
              <input
                type="checkbox"
                id="adsAccount"
                checked={formData.googleAds?.hasAccount || false}
                onChange={(e) => updateFields({
                  googleAds: {
                    ...formData.googleAds,
                    hasAccount: e.target.checked
                  }
                })}
                className="h-4 w-4 accent-loud cursor-pointer"
              />
              <label htmlFor="adsAccount" className="cursor-pointer select-none flex-1">
                I already have a Google Ads account
              </label>
            </div>

            <div className={checkItemClass}>
              <input
                type="checkbox"
                id="adsManagement"
                checked={formData.googleAds?.needManagement || false}
                onChange={(e) => updateFields({
                  googleAds: {
                    ...formData.googleAds,
                    needManagement: e.target.checked
                  }
                })}
                className="h-4 w-4 accent-loud cursor-pointer"
              />
              <label htmlFor="adsManagement" className="cursor-pointer select-none flex-1">
                I need help with ad management
              </label>
            </div>
          </div>
        )}
      </div>

      <div>
        <label htmlFor="deliveryTimeframe" className={labelClass}>
          Delivery Timeframe <span className="text-status-err">*</span>
        </label>
        <select
          id="deliveryTimeframe"
          className={`${fieldClass} ${errors.deliveryTimeframe ? 'border-status-err' : ''}`}
          value={formData.deliveryTimeframe || ''}
          onChange={(e) => updateFields({ deliveryTimeframe: e.target.value })}
          onBlur={() => handleBlur('deliveryTimeframe')}
          required
        >
          <option value="">Select timeframe</option>
          <option value="1month">Less than 1 month</option>
          <option value="1-3months">1-3 months</option>
          <option value="3-6months">3-6 months</option>
          <option value="6months+">6+ months</option>
          <option value="flexible">Flexible</option>
        </select>
        {errors.deliveryTimeframe && <div className="mt-1.5 text-xs text-status-err">{errors.deliveryTimeframe}</div>}
      </div>
    </div>
  );
}
