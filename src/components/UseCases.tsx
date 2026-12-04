import React, { useState } from 'react';
import { 
  BookOpen, Landmark, GraduationCap, ShoppingBag, 
  Gamepad2, ArrowRight, Check, TrendingUp
} from 'lucide-react';

interface UseCasesProps {
  lang: 'en' | 'hi';
  onOpenApiKeyModal: () => void;
}

export const UseCases: React.FC<UseCasesProps> = ({ lang, onOpenApiKeyModal }) => {
  const [activeCategory, setActiveCategory] = useState<string>('audiobooks');

  const useCases = [
    {
      id: 'audiobooks',
      icon: BookOpen,
      name: lang === 'en' ? 'Audiobooks & Podcasts' : 'ऑडियोबुक्स एवं पॉडकास्ट',
      headline: 'Theatrical Hindi Audio Series at 1/10th Production Cost',
      description: 'Convert hundreds of Hindi romance, thriller, and self-help manuscripts into binge-worthy audiobooks with character-specific voices and Navarasa pacing.',
      stats: [
        { label: 'Production Cost Reduction', value: '88%' },
        { label: 'Time-to-Publish', value: '4 Hours vs 3 Weeks' },
        { label: 'Audience Completion Jump', value: '+42%' },
      ],
      features: [
        'Multi-character voice assignment within single manuscript',
        'Automatic dialogue breath intakes and dramatic pauses',
        'Lossless 48 kHz export ready for Audible and Spotify',
      ],
    },
    {
      id: 'fintech',
      icon: Landmark,
      name: lang === 'en' ? 'FinTech & IVR Voicebots' : 'फिनटेक एवं बैंकिंग बॉट',
      headline: 'Tier-2 & Tier-3 Customer Resolution with Zero Robotic Stutter',
      description: 'Automate loan reminders, payment confirmations, and fraud verification calls in fluent Hindi with exact currency and number articulation.',
      stats: [
        { label: 'First Contact Resolution', value: '68%' },
        { label: 'Edge TTFA Latency', value: '< 118ms' },
        { label: 'Digit & Currency Accuracy', value: '99.9%' },
      ],
      features: [
        'Interruption-friendly duplex audio streaming',
        'Exact Hindi numeral phonetics (जैसे: बहत्तर हज़ार चार सौ)',
        'Full RBI data residency and banking security standards',
      ],
    },
    {
      id: 'edtech',
      icon: GraduationCap,
      name: lang === 'en' ? 'EdTech & Vernacular Learning' : 'शिक्षा एवं ई-लर्निंग',
      headline: 'Democratize Quality Education Across Hindi Heartland',
      description: 'Scale K-12 STEM video explanations and competitive exam coaching into colloquial Hindi with crystal-clear mathematical pronunciation.',
      stats: [
        { label: 'Course Catalog Scaled', value: '15,000+ Hrs' },
        { label: 'Student Engagement', value: '+54%' },
        { label: 'Language Localization', value: 'Instant' },
      ],
      features: [
        'Natural pronunciation of English technical jargon (Photosynthesis, Kinetic)',
        'Gentle and patient pedagogical cadence for young learners',
        'Sub-title synchronization timestamps included in API',
      ],
    },
    {
      id: 'commerce',
      icon: ShoppingBag,
      name: lang === 'en' ? 'Quick Commerce & Hyperlocal Ads' : 'क्विक-कॉमर्स एवं प्रचार',
      headline: 'Localized High-Energy Audio Ads in Seconds',
      description: 'Generate dynamic flash deal alerts, festival greetings, and rider delivery notifications with infectious Bambaiya or Delhi street energy.',
      stats: [
        { label: 'Click-Through Rate (CTR)', value: '+3.2x' },
        { label: 'Audio Creative Production', value: '< 2 Mins' },
        { label: 'Conversion Lift', value: '+28%' },
      ],
      features: [
        'High-tempo, punchy delivery designed for short-form video ads',
        'Dynamic variable substitution (User Name, Store Name, Discount Code)',
        'Upbeat commercial voice models tuned for retail urgency',
      ],
    },
    {
      id: 'gaming',
      icon: Gamepad2,
      name: lang === 'en' ? 'Gaming NPCs & Virtual Avatars' : 'गेमिंग एवं वर्चुअल पात्र',
      headline: 'Living, Breathing Indian Characters for Interactive Worlds',
      description: 'Power dynamic dialogues and emotional reactions in mobile gaming and metaverse avatars with real-time low-latency neural speech.',
      stats: [
        { label: 'Dialogue Lines Generated', value: '1M+' },
        { label: 'Runtime Audio Latency', value: 'Sub-120ms' },
        { label: 'Player Immersion Score', value: '4.9 / 5.0' },
      ],
      features: [
        'Dynamic emotion modulation based on in-game states',
        'Dialectal versatility (Mewari, Bhojpuri, Haryanvi battle cries)',
        'Lightweight streaming payload for mobile network constraints',
      ],
    },
  ];

  const activeData = useCases.find((u) => u.id === activeCategory) || useCases[0];

  return (
    <section id="use-cases" className="py-20 md:py-28 border-t border-white/5 bg-[#080b13]/60 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-orange-500/10 text-orange-400 border border-orange-500/20 mb-3">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>{lang === 'en' ? 'Industry Solutions' : 'उद्योग समाधान'}</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight mb-4">
            {lang === 'en' ? (
              <>
                Powering the Audio Economy of <span className="text-gradient-saffron">New India.</span>
              </>
            ) : (
              <>
                नए भारत की संपूर्ण <span className="text-gradient-saffron">ऑडियो अर्थव्यवस्था।</span>
              </>
            )}
          </h2>
          <p className="text-base text-slate-300">
            {lang === 'en'
              ? 'Discover how leading Indian enterprises unlock viral engagement and massive operational savings.'
              : 'जानिए कैसे भारत की अग्रणी कंपनियाँ ध्वनि AI द्वारा लाखों उपयोगकर्ताओं तक पहुँच रही हैं।'}
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {useCases.map((category) => {
            const Icon = category.icon;
            const isSelected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 border ${
                  isSelected
                    ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white border-orange-400/40 shadow-lg shadow-orange-500/20'
                    : 'bg-slate-900/60 text-slate-400 hover:text-white border-white/5 hover:border-white/15'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{category.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active Use Case Deep Dive Card */}
        <div className="glass-panel p-6 sm:p-10 rounded-3xl border border-white/10 max-w-5xl mx-auto shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: Details & Features */}
            <div className="lg:col-span-7">
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mb-3">
                {activeData.headline}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                {activeData.description}
              </p>

              <div className="space-y-2.5 mb-8">
                {activeData.features.map((feature, fIdx) => (
                  <div key={fIdx} className="flex items-start gap-2.5 text-xs text-slate-200">
                    <div className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3" />
                    </div>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={onOpenApiKeyModal}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-400 hover:to-amber-500 text-white font-bold text-xs shadow-lg shadow-orange-500/20 flex items-center gap-2"
              >
                <span>Deploy for this Use Case</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Right Column: Key Metric Badges */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              {activeData.stats.map((stat, sIdx) => (
                <div
                  key={sIdx}
                  className="p-4 rounded-2xl bg-[#06080e]/90 border border-white/10 flex items-center justify-between"
                >
                  <span className="text-xs text-slate-400 font-medium">{stat.label}</span>
                  <span className="font-display font-extrabold text-2xl text-gradient-saffron font-mono">
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
