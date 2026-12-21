'use client';

export default function ReviewForm({ formData }) {
  const formatBudget = (budgetCode) => {
    const budgetMap = {
      'under50k': 'Under ₹50,000',
      '50k-1l': '₹50,000 - ₹1,00,000',
      '1l-3l': '₹1,00,000 - ₹3,00,000',
      '3l-5l': '₹3,00,000 - ₹5,00,000',
      '5l-10l': '₹5,00,000 - ₹10,00,000',
      '10l+': 'Above ₹10,00,000',
      'undecided': 'Undecided / Need Consultation'
    };
    return budgetMap[budgetCode] || budgetCode;
  };

  const formatAdsBudget = (budgetCode) => {
    const adsBudgetMap = {
      '10k-25k': '₹10,000 - ₹25,000 per month',
      '25k-50k': '₹25,000 - ₹50,000 per month',
      '50k-1l': '₹50,000 - ₹1,00,000 per month',
      '1l-2l': '₹1,00,000 - ₹2,00,000 per month',
      '2l+': 'Above ₹2,00,000 per month',
      'undecided': 'Undecided (need consultation)'
    };
    return adsBudgetMap[budgetCode] || budgetCode;
  };

  const formatTimeline = (timelineCode) => {
    const timelineMap = {
      'asap': 'As soon as possible',
      '1month': 'Within 1 month',
      '1-3months': '1-3 months',
      '3-6months': '3-6 months',
      '6months+': 'More than 6 months',
      'flexible': 'Flexible'
    };
    return timelineMap[timelineCode] || timelineCode;
  };

  const formatServiceType = (serviceCode) => {
    const serviceMap = {
      'portfolio': 'Portfolio',
      'blog': 'Blog',
      'ecommerce': 'E-commerce',
      'business': 'Business/Corporate',
      'saas': 'SaaS/Web Application',
      'nonprofit': 'Non-profit/Organization',
      'educational': 'Educational',
      'other': 'Other'
    };
    return serviceMap[serviceCode] || serviceCode;
  };

  const formatDeliveryTimeframe = (timeframeCode) => {
    const timeframeMap = {
      '1month': 'Less than 1 month',
      '1-3months': '1-3 months',
      '3-6months': '3-6 months',
      '6months+': '6+ months',
      'flexible': 'Flexible'
    };
    return timeframeMap[timeframeCode] || timeframeCode;
  };

  const formatPageCount = (countCode) => {
    const countMap = {
      '1-5': '1-5 pages (Basic)',
      '6-10': '6-10 pages (Standard)',
      '11-20': '11-20 pages (Advanced)',
      '20+': '20+ pages (Enterprise)',
      'unknown': 'Not sure yet'
    };
    return countMap[countCode] || countCode;
  };

  const sectionClass = 'rounded-xl bg-recessed border border-line p-5 space-y-3';
  const headingClass = 'font-display text-base font-bold text-loud pb-2 border-b border-line';
  const rowClass = 'flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4 text-sm';
  const keyClass = 'sm:w-44 shrink-0 text-ink-muted font-medium';
  const valClass = 'text-ink-main font-medium break-words';

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-bold text-ink-main mb-2">Review Your Information</h2>
        <p className="text-sm text-ink-secondary">
          Please review your information before submitting the estimate request.
        </p>
      </div>

      <div className={sectionClass}>
        <h3 className={headingClass}>Personal Information</h3>
        <div className={rowClass}>
          <span className={keyClass}>Name:</span>
          <span className={valClass}>{formData.name}</span>
        </div>
        <div className={rowClass}>
          <span className={keyClass}>Business Name:</span>
          <span className={valClass}>{formData.businessName || 'Not provided'}</span>
        </div>
        <div className={rowClass}>
          <span className={keyClass}>Email:</span>
          <span className={valClass}>{formData.email}</span>
        </div>
        <div className={rowClass}>
          <span className={keyClass}>Phone:</span>
          <span className={valClass}>{formData.phone || 'Not provided'}</span>
        </div>
        <div className={rowClass}>
          <span className={keyClass}>Old Website:</span>
          <span className={valClass}>{formData.oldWebsite || 'Not provided'}</span>
        </div>
        {formData.socialHandles && formData.socialHandles.length > 0 && formData.socialHandles[0].platform && (
          <div className={rowClass}>
            <span className={keyClass}>Social Handles:</span>
            <div className={valClass}>
              {formData.socialHandles.map((social, index) =>
                social.platform && (
                  <div key={index}>
                    {social.platform}: {social.handle}
                  </div>
                )
              )}
            </div>
          </div>
        )}
      </div>

      <div className={sectionClass}>
        <h3 className={headingClass}>Website Needs</h3>
        <div className={rowClass}>
          <span className={keyClass}>Design Approach:</span>
          <span className={valClass}>{formatServiceType(formData.websiteDesignApproach)}</span>
        </div>
        <div className={rowClass}>
          <span className={keyClass}>Page Count:</span>
          <span className={valClass}>{formatPageCount(formData.pageCount)}</span>
        </div>
        <div className={rowClass}>
          <span className={keyClass}>Mobile First:</span>
          <span className={valClass}>{formData.mobileFirst ? 'Yes' : 'No'}</span>
        </div>
        <div className={rowClass}>
          <span className={keyClass}>Convert Old Website:</span>
          <span className={valClass}>{formData.convertOldWebsite ? 'Yes' : 'No'}</span>
        </div>
        <div className={rowClass}>
          <span className={keyClass}>Description:</span>
          <div className="text-ink-secondary leading-relaxed whitespace-pre-wrap break-words">
            {formData.websiteDescription}
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className={headingClass}>Technical Choices</h3>
        {formData.frontendStack && formData.frontendStack.length > 0 && (
          <div className={rowClass}>
            <span className={keyClass}>Frontend Stack:</span>
            <span className={valClass}>{formData.frontendStack.join(', ')}</span>
          </div>
        )}
        <div className={rowClass}>
          <span className={keyClass}>Backend:</span>
          <span className={valClass}>{formData.backend}</span>
        </div>
        <div className={rowClass}>
          <span className={keyClass}>Database:</span>
          <span className={valClass}>{formData.database}</span>
        </div>
        {formData.integrations && formData.integrations.length > 0 && (
          <div className={rowClass}>
            <span className={keyClass}>Integrations:</span>
            <span className={valClass}>{formData.integrations.join(', ')}</span>
          </div>
        )}
        {formData.paymentGateway?.enabled && (
          <div className={rowClass}>
            <span className={keyClass}>Payment Gateway:</span>
            <span className={valClass}>{formData.paymentGateway.gateway}</span>
          </div>
        )}
        {formData.googleAds?.runAds && (
          <>
            <div className={rowClass}>
              <span className={keyClass}>Google Ads:</span>
              <span className={valClass}>Yes</span>
            </div>
            {formData.googleAds.budget && (
              <div className={rowClass}>
                <span className={keyClass}>Ads Budget:</span>
                <span className={valClass}>{formatAdsBudget(formData.googleAds.budget)}</span>
              </div>
            )}
            {formData.googleAds.keywords && (
              <div className={rowClass}>
                <span className={keyClass}>Ads Keywords:</span>
                <span className={valClass}>{formData.googleAds.keywords}</span>
              </div>
            )}
            <div className={rowClass}>
              <span className={keyClass}>Ads Management:</span>
              <span className={valClass}>{formData.googleAds.needManagement ? 'Yes' : 'No'}</span>
            </div>
          </>
        )}
        <div className={rowClass}>
          <span className={keyClass}>Delivery Timeframe:</span>
          <span className={valClass}>{formatDeliveryTimeframe(formData.deliveryTimeframe)}</span>
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className={headingClass}>Budget &amp; Timeline</h3>
        <div className={rowClass}>
          <span className={keyClass}>Budget Range:</span>
          <span className={valClass}>{formatBudget(formData.budget)}</span>
        </div>
        <div className={rowClass}>
          <span className={keyClass}>Timeline:</span>
          <span className={valClass}>{formatTimeline(formData.timeline)}</span>
        </div>
        {formData.additionalInfo && (
          <div className={rowClass}>
            <span className={keyClass}>Additional Information:</span>
            <div className="text-ink-secondary leading-relaxed whitespace-pre-wrap break-words">
              {formData.additionalInfo}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
