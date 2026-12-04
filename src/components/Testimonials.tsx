import React from 'react';
import { Star, Quote, CheckCircle, MessageSquare } from 'lucide-react';
import { TESTIMONIALS } from '../data/voices';

interface TestimonialsProps {
  lang: 'en' | 'hi';
}

export const Testimonials: React.FC<TestimonialsProps> = ({ lang }) => {
  return (
    <section className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-orange-500/10 text-orange-400 border border-orange-500/20 mb-3">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{lang === 'en' ? 'Customer Stories' : 'ग्राहकों के अनुभव'}</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight mb-4">
            {lang === 'en' ? (
              <>
                Loved by India's Top <span className="text-gradient-saffron">Audio & Tech Leaders.</span>
              </>
            ) : (
              <>
                भारत के शीर्ष तकनीक एवं मीडिया दिग्गजों की <span className="text-gradient-saffron">पहली पसंद।</span>
              </>
            )}
          </h2>
          <p className="text-base text-slate-300">
            {lang === 'en'
              ? 'Hear how engineering teams and audio creators transformed their products with Dhwani AI.'
              : 'जानिए कैसे इंजीनियरिंग टीमों और कंटेंट निर्माताओं ने ध्वनि AI से अपने उत्पादों को नई ऊंचाइयों पर पहुँचाया।'}
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="glass-panel p-6 sm:p-7 rounded-2xl border border-white/10 hover:border-orange-500/30 transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Rating stars & Quote glyph */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-orange-500/30 group-hover:text-orange-500/60 transition-colors" />
                </div>

                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed italic mb-6">
                  "{item.quote}"
                </p>
              </div>

              <div>
                {/* Metric callout */}
                <div className="p-3 rounded-xl bg-orange-500/10 border border-orange-500/20 mb-4 flex items-center justify-between">
                  <span className="text-[11px] text-slate-300">{item.metricLabel}</span>
                  <span className="font-display font-bold text-base text-orange-400 font-mono">
                    {item.metric}
                  </span>
                </div>

                {/* Author Info */}
                <div className="flex items-center gap-3 pt-3 border-t border-white/5">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-10 h-10 rounded-full object-cover border border-orange-500/30"
                  />
                  <div>
                    <div className="flex items-center gap-1">
                      <span className="font-bold text-xs text-white">{item.name}</span>
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                    </div>
                    <span className="text-[10px] text-slate-400 block -mt-0.5">
                      {item.title}, <span className="text-slate-300">{item.company}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
