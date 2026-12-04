import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Sparkles } from 'lucide-react';
import { FAQS } from '../data/voices';

interface FAQProps {
  lang: 'en' | 'hi';
}

export const FAQ: React.FC<FAQProps> = ({ lang }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState<'all' | 'language' | 'technical' | 'pricing' | 'general'>('all');

  const filteredFaqs = FAQS.filter((item) => {
    if (activeCategory === 'all') return true;
    return item.category === activeCategory;
  });

  return (
    <section id="faq" className="py-20 md:py-28 relative scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-orange-500/10 text-orange-400 border border-orange-500/20 mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{lang === 'en' ? 'Frequently Asked Questions' : 'अक्सर पूछे जाने वाले सवाल'}</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight mb-4">
            {lang === 'en' ? (
              <>
                Everything You Need to Know About <span className="text-gradient-saffron">Dhwani AI.</span>
              </>
            ) : (
              <>
                ध्वनि AI के संबंध में आपके <span className="text-gradient-saffron">सभी प्रश्नों के उत्तर।</span>
              </>
            )}
          </h2>
          <p className="text-sm text-slate-300">
            {lang === 'en'
              ? 'Clear answers regarding phonetics, edge latency, Hinglish support, and enterprise compliance.'
              : 'उच्चारण सटीकता, लेटेंसी, हिंग्लिश और उद्यम सुरक्षा से जुड़े आवश्यक उत्तर।'}
          </p>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            {[
              { id: 'all', label: 'All Questions' },
              { id: 'language', label: 'Devanagari & Hinglish' },
              { id: 'technical', label: 'Latency & API' },
              { id: 'pricing', label: 'Pricing & Rights' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id as typeof activeCategory)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  activeCategory === tab.id
                    ? 'bg-orange-500 text-white font-semibold shadow-sm'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-white/5'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="glass-panel rounded-2xl border border-white/10 overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none hover:bg-white/[0.02]"
                  aria-expanded={isOpen}
                >
                  <span className="font-display font-bold text-base sm:text-lg text-white">
                    {faq.question}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-center text-slate-300 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 bg-orange-500/20 text-orange-400' : ''
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 sm:pb-6 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/5 pt-4">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Need more help banner */}
        <div className="mt-12 p-6 rounded-2xl bg-[#0a0e1a] border border-white/10 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h4 className="font-bold text-sm text-white flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-orange-400" />
              Have custom linguistic or dialect requirements?
            </h4>
            <p className="text-xs text-slate-400 mt-0.5">
              Our Indic research team can train bespoke regional dialects (Bhojpuri, Marwari, Chhattisgarhi, Maithili).
            </p>
          </div>
          <a
            href="mailto:research@dhwani.ai"
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white whitespace-nowrap border border-white/10 transition-colors"
          >
            Contact ML Research Team →
          </a>
        </div>
      </div>
    </section>
  );
};
