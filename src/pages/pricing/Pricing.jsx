// FILE: src/pages/pricing/Pricing.jsx
import React, { useState } from 'react';
import { FiCheck } from 'react-icons/fi';
import { PRICING_TIERS } from '../../utils/constants';
import { formatCurrency } from '../../utils/formatters';

const Pricing = () => {
  const [billingPeriod, setBillingPeriod] = useState('monthly');

  const tiers = [
    { ...PRICING_TIERS.FREE, id: 'free' },
    { ...PRICING_TIERS.PROFESSIONAL, id: 'professional' },
    { ...PRICING_TIERS.ENTERPRISE, id: 'enterprise' },
  ];

  return (
    <div className="min-h-screen bg-surface py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-display font-bold text-text-base mb-4">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-text-muted mb-8">
            Choose the plan that's right for your business
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center gap-4 bg-white rounded-lg p-1 shadow-card">
            <button
              onClick={() => setBillingPeriod('monthly')}
              className={`px-6 py-2 rounded-md font-medium transition-all ${
                billingPeriod === 'monthly'
                  ? 'bg-primary text-white'
                  : 'text-text-muted hover:text-text-base'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod('annual')}
              className={`px-6 py-2 rounded-md font-medium transition-all ${
                billingPeriod === 'annual'
                  ? 'bg-primary text-white'
                  : 'text-text-muted hover:text-text-base'
              }`}
            >
              Annual
              <span className="ml-2 badge badge-success text-xs">20% off</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tiers.map((tier, index) => (
            <div
              key={tier.id}
              className={`card-base ${
                index === 1 ? 'ring-2 ring-primary transform scale-105' : ''
              }`}
            >
              {index === 1 && (
                <div className="absolute top-0 right-0 bg-primary text-white px-4 py-1 rounded-bl-lg rounded-tr-lg text-sm font-semibold">
                  Popular
                </div>
              )}

              <h3 className="text-2xl font-bold text-text-base mb-2">{tier.name}</h3>
              <div className="mb-6">
                <span className="text-5xl font-bold text-text-base">
                  {tier.price === 0 ? 'Free' : formatCurrency(tier.price)}
                </span>
                {tier.price > 0 && (
                  <span className="text-text-muted">/month</span>
                )}
              </div>

              <ul className="space-y-3 mb-8">
                {tier.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <FiCheck className="text-success mt-1 flex-shrink-0" size={18} />
                    <span className="text-text-muted">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-md font-semibold transition-all ${
                  index === 1
                    ? 'btn-primary'
                    : 'btn-outline'
                }`}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Pricing;
