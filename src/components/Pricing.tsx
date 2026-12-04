import React, { useState } from 'react';
import { Check, Sparkles, ArrowRight, Calculator } from 'lucide-react';
import { PRICING_PLANS } from '../data/voices';

interface PricingProps {
  lang: 'en' | 'hi';
  onOpenApiKeyModal: () => void;
}

export const Pricing: React.FC<PricingProps> = ({ lang, onOpenApiKeyModal }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const [calculatorChars, setCalculatorChars] = useState<number>(350000);

  // Estimator math
  const estimatedMinutes = Math.round(calculatorChars / 850);
  const estimatedInr = Math.round((calculatorChars <= 10000 ? 0 : calculatorChars <= 350000 ? 2400 : (calculatorChars / 1000) * 12));

  return (
    <section id="pricing" className="py-20 md:py-28 border-t border-white/5 bg-[#07090e] relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-orange-500/10 text-orange-400 border border-orange-500/20 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{lang === 'en' ? 'Transparent Pricing' : 'सरल एवं पारदर्शी मूल्य'}</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight mb-4">
            {lang === 'en' ? (
              <>
                Start Free. <span className="text-gradient-saffron">Scale with Bharat.</span>
              </>
            ) : (
              <>
                निःशुल्क शुरुआत करें। <span className="text-gradient-saffron">मांग अनुसार विस्तार करें।</span>
              </>
            )}
          </h2>
          <p className="text-base text-slate-300">
            {lang === 'en'
              ? 'No hidden fees. Every plan includes full access to authentic Devanagari Hindi neural models.'
              : 'कोई छुपा शुल्क नहीं। प्रत्येक प्लान में वास्तविक देवनागरी न्यूरल मॉडल तक सीधी पहुँच।'}
          </p>

          {/* Billing Cycle Toggle */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <span className={`text-xs font-semibold ${billingCycle === 'monthly' ? 'text-white' : 'text-slate-400'}`}>
              {lang === 'en' ? 'Monthly' : 'मासिक'}
            </span>
            <button
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
              className="w-14 h-7 rounded-full bg-slate-800 p-1 relative border border-white/10 transition-colors focus:outline-none"
              aria-label="Toggle billing cycle"
            >
              <div
                className={`w-5 h-5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 transition-transform ${
                  billingCycle === 'annual' ? 'translate-x-7' : 'translate-x-0'
                }`}
              />
            </button>
            <span className={`text-xs font-semibold flex items-center gap-1.5 ${billingCycle === 'annual' ? 'text-white' : 'text-slate-400'}`}>
              <span>{lang === 'en' ? 'Annual Billing' : 'वार्षिक (20% छूट)'}</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-orange-500/20 text-orange-400 border border-orange-500/30">
                Save 20%
              </span>
            </span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          {PRICING_PLANS.map((plan) => {
            const price = billingCycle === 'annual' ? plan.priceAnnual : plan.priceMonthly;
            const isPopular = plan.popular;

            return (
              <div
                key={plan.id}
                className={`rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 relative ${
                  isPopular
                    ? 'bg-gradient-to-b from-[#151a28] to-[#0c101c] border-2 border-orange-500/70 shadow-2xl shadow-orange-500/15 lg:-translate-y-2'
                    : 'glass-panel border border-white/10 hover:border-white/20'
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md uppercase tracking-wider">
                    {plan.hindiBadge || 'MOST POPULAR'}
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-display font-bold text-xl text-white">{plan.name}</h3>
                    {!isPopular && plan.hindiBadge && (
                      <span className="text-[10px] font-hindi text-slate-400 px-2 py-0.5 rounded bg-white/5">
                        {plan.hindiBadge}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-300 mb-6 leading-relaxed">
                    {plan.description}
                  </p>

                  {/* Price */}
                  <div className="mb-6 pb-6 border-b border-white/10">
                    <div className="flex items-baseline gap-1">
                      <span className="font-display font-extrabold text-4xl sm:text-5xl text-white">
                        ${price}
                      </span>
                      <span className="text-xs text-slate-400">
                        {plan.priceMonthly === 0 ? '' : '/ month'}
                      </span>
                    </div>
                    {billingCycle === 'annual' && plan.priceMonthly > 0 && (
                      <span className="text-[11px] text-orange-400 block mt-1">
                        Billed annually ($ {price * 12}/yr)
                      </span>
                    )}
                    <div className="mt-3 text-xs font-mono text-amber-300/90 font-semibold">
                      {plan.characterLimit}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {plan.concurrency}
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="space-y-3 mb-8">
                    {plan.features.map((feature, fIndex) => (
                      <div key={fIndex} className="flex items-start gap-2.5 text-xs text-slate-200">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <button
                  onClick={onOpenApiKeyModal}
                  className={`w-full py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg ${
                    isPopular
                      ? 'bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-400 hover:to-amber-500 text-white shadow-orange-500/25'
                      : 'bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white border border-white/10'
                  }`}
                >
                  <span>{plan.ctaText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>

        {/* INTERACTIVE USAGE ESTIMATOR CALCULATOR */}
        <div className="max-w-4xl mx-auto glass-panel p-6 sm:p-8 rounded-3xl border border-white/10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-white">
                {lang === 'en' ? 'Interactive Volume & Cost Estimator' : 'उपयोग एवं लागत कैलकुलेटर'}
              </h3>
              <p className="text-xs text-slate-400">
                Adjust characters per month to see estimated audio minutes and plan fit.
              </p>
            </div>
          </div>

          <div className="mb-6">
            <div className="flex justify-between items-center text-xs mb-2">
              <span className="text-slate-300 font-semibold">Monthly Character Volume:</span>
              <span className="font-mono text-base font-bold text-orange-400">
                {calculatorChars.toLocaleString()} characters
              </span>
            </div>
            <input
              type="range"
              min="10000"
              max="2000000"
              step="10000"
              value={calculatorChars}
              onChange={(e) => setCalculatorChars(parseInt(e.target.value))}
              className="w-full accent-orange-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
              <span>10K (Free)</span>
              <span>350K (Pro)</span>
              <span>1M (Growth)</span>
              <span>2M+ (Scale)</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/5 text-center">
            <div className="p-3 rounded-xl bg-slate-900/60 border border-white/5">
              <span className="text-[11px] text-slate-400 block">Est. Audio Output</span>
              <span className="font-display font-bold text-lg text-white font-mono">
                ~{estimatedMinutes} Minutes
              </span>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/60 border border-white/5">
              <span className="text-[11px] text-slate-400 block">Equivalent Output</span>
              <span className="font-display font-bold text-lg text-amber-300 font-mono">
                {Math.max(1, Math.round(estimatedMinutes / 45))} Full Episodes
              </span>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/60 border border-white/5">
              <span className="text-[11px] text-slate-400 block">Est. Monthly Cost</span>
              <span className="font-display font-bold text-lg text-emerald-400 font-mono">
                {calculatorChars <= 10000 ? 'Free ($0)' : `₹${estimatedInr.toLocaleString()}/mo`}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
