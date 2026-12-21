'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

const PricingPlans = () => {
  const [isAnnual, setIsAnnual] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4
      }
    }
  };

  const plans = [
    {
      name: "Essential",
      description: "Perfect for small businesses just getting started",
      monthlyPrice: 499,
      annualPrice: 5499,
      features: [
        "Responsive website design",
        "Content management system",
        "Basic SEO optimization",
        "Contact form integration",
        "Mobile-friendly design"
      ],
      popular: false,
      color: "var(--link)"
    },
    {
      name: "Professional",
      description: "Ideal for growing businesses seeking more features",
      monthlyPrice: 999,
      annualPrice: 10999,
      features: [
        "Everything in Essential",
        "E-commerce functionality",
        "Custom animations",
        "Advanced SEO package",
        "Social media integration",
        "Premium support"
      ],
      popular: true,
      color: "var(--primary)"
    },
    {
      name: "Enterprise",
      description: "For established businesses with complex requirements",
      monthlyPrice: 1999,
      annualPrice: 21999,
      features: [
        "Everything in Professional",
        "Custom web application development",
        "API integrations",
        "Advanced analytics",
        "Dedicated support",
        "Priority updates",
        "Performance optimization"
      ],
      popular: false,
      color: "var(--accent)"
    }
  ];

  return (
    <section className="w-full bg-main border-t border-line py-20 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center max-w-[60ch] mx-auto mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink-main mb-3">Choose Your Plan</h2>
          <p className="text-ink-secondary text-base">Select the package that best suits your business needs</p>
        </div>

        <div className="flex items-center justify-center gap-4 mb-12">
          <span className={`text-sm font-medium ${isAnnual ? 'text-ink-muted' : 'text-ink-main font-semibold'}`}>Monthly</span>
          <button
            type="button"
            aria-label="Toggle annual billing"
            aria-pressed={isAnnual}
            className="relative w-14 h-8 rounded-full bg-accent border border-line-strong p-1 transition-colors"
            onClick={() => setIsAnnual(!isAnnual)}
          >
            <div
              className={`w-6 h-6 rounded-full bg-loud transition-transform duration-200 ${
                isAnnual ? 'translate-x-6' : 'translate-x-0'
              }`}
            ></div>
          </button>
          <span className={`text-sm font-medium flex items-center gap-2 ${isAnnual ? 'text-ink-main font-semibold' : 'text-ink-muted'}`}>
            Annual <span className="text-xs font-semibold text-loud">Save 10%</span>
          </span>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              className={`flex flex-col rounded-2xl bg-accent border overflow-hidden shadow-soft hover:shadow-elev transition-shadow ${
                plan.popular ? 'border-loud-border ring-1 ring-loud-border' : 'border-line'
              }`}
              variants={cardVariants}
            >
              <div className={`p-7 border-b border-line ${plan.popular ? 'bg-loud-soft' : 'bg-main-alt'}`}>
                {plan.popular && (
                  <span className="block text-[0.7rem] font-mono font-semibold uppercase tracking-[0.12em] text-loud mb-2">
                    Popular Choice
                  </span>
                )}
                <h3 className="font-display text-2xl font-semibold text-ink-main mb-2">{plan.name}</h3>
                <p className="text-sm text-ink-secondary">{plan.description}</p>
              </div>

              <div className="px-7 pt-7 pb-5 flex items-baseline gap-1">
                <span className="text-lg font-medium text-ink-muted">$</span>
                <span className="font-display text-4xl font-semibold text-ink-main tracking-tight">
                  {isAnnual ? plan.annualPrice : plan.monthlyPrice}
                </span>
                <span className="text-sm text-ink-muted">{isAnnual ? '/year' : '/month'}</span>
              </div>

              <ul className="px-7 pb-7 flex flex-col gap-3 flex-1">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                    <svg className="w-4 h-4 mt-0.5 shrink-0" viewBox="0 0 24 24" fill="none">
                      <path d="M20 6L9 17L4 12" stroke={plan.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="px-7 pb-7">
                <div className="w-full py-3 px-4 rounded-full bg-recessed border border-line-strong text-center text-sm font-semibold text-ink-main">
                  <span>Get your estimate now</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-14 rounded-2xl bg-accent border border-line p-8 text-center shadow-soft">
          <h3 className="font-display text-2xl font-semibold text-ink-main mb-2">Need a custom solution?</h3>
          <p className="text-ink-secondary text-sm mb-6">Contact us for a tailored quote that fits your exact requirements.</p>
          <div className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-loud-soft border border-loud-border text-loud text-sm font-semibold">
            <svg className="w-4 h-4 stroke-current" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M14 2V8H20" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M16 13H8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M16 17H8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M10 9H9H8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>Get your custom estimate</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingPlans;
