import React from 'react';
import { 
  Sparkles, Zap, Shield, Cpu, Mic, 
  ArrowUpRight, HeartHandshake, AudioWaveform
} from 'lucide-react';

interface FeaturesProps {
  lang: 'en' | 'hi';
  onOpenApiKeyModal: () => void;
}

export const Features: React.FC<FeaturesProps> = ({ lang, onOpenApiKeyModal }) => {
  const featuresList = [
    {
      icon: Sparkles,
      title: lang === 'en' ? 'Devanagari Nukta & Matra Mastery' : 'देवनागरी नुक्ता एवं मात्रा शुद्धता',
      badge: '99.8% Precision',
      badgeColor: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
      description: lang === 'en'
        ? 'Proprietary Indic acoustic tokenizer resolves subtle distinctions like ज़ vs ज, फ़ vs फ, ड़ vs ढ़, and conjunct syllables (संयुक्ताक्षर) with zero synthetic artifacts.'
        : 'स्वामित्व Indic ध्वन्यात्मक मॉडल ज़, फ़, ड़, ढ़ और कठिन संयुक्ताक्षरों का बिना किसी त्रुटि के प्रामाणिक उच्चारण करता है।',
      metric: '45,000+ Hrs Native Indic Training',
    },
    {
      icon: AudioWaveform,
      title: lang === 'en' ? 'Seamless Hinglish Code-Switching' : 'स्वाभाविक हिंग्लिश प्रवाह',
      badge: 'Bilingual Attention',
      badgeColor: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
      description: lang === 'en'
        ? 'Speak like modern India. Naturally transitions between colloquial Hindi and English words like "Meeting", "Deliver", "Schedule", without jarring Americanized accents.'
        : 'शहरी भारत की बोलचाल। हिंदी व्याकरण और अंग्रेज़ी तकनीकी शब्दों के बीच सहज संक्रमण, बिना किसी कृत्रिम विदेशी लहजे के।',
      metric: 'Zero Accent Shock',
    },
    {
      icon: HeartHandshake,
      title: lang === 'en' ? 'Navarasa Emotional Architecture' : 'नवरस भावुक अभिव्यक्ति',
      badge: '9 Classical Rasas',
      badgeColor: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
      description: lang === 'en'
        ? 'Infuse authentic theatrical emotion into audiobooks and commercials. Modulate between Veera (Heroic), Karuna (Empathy), Hasya (Humor), and Shanta (Serenity).'
        : 'ऑडियोबुक्स और विज्ञापनों में सजीव अभिनय। वीर रस, शांत रस, हास्य, और करुण रस में सहज रूपांतरण।',
      metric: 'Fine-Grain Prosody Control',
    },
    {
      icon: Zap,
      title: lang === 'en' ? 'Sub-120ms Edge WebSocket Streaming' : '120ms अल्ट्रा-लो लेटेंसी स्ट्रीमिंग',
      badge: 'Mumbai Edge (ap-south-1)',
      badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      description: lang === 'en'
        ? 'Engineered for interruption-friendly real-time customer voicebots, FinTech IVRs, and AI receptionists with lightning-fast Time-to-First-Audio (TTFA).'
        : 'ग्राहक सेवा वॉयसबॉट, बैंकिंग IVR और AI रिसेप्शनिस्ट के लिए वास्तविक समय में बिना किसी रुकावट के त्वरित संवाद।',
      metric: '< 118ms Average TTFA',
    },
    {
      icon: Mic,
      title: lang === 'en' ? 'Zero-Shot Hindi Voice Cloning' : '30-सेकंड वॉइस क्लोनिंग',
      badge: 'Few-Shot Diffusion',
      badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
      description: lang === 'en'
        ? 'Replicate regional speaker identities—from Awadhi and Lucknowi cadences to Mumbaiya street flairs—with as little as 30 seconds of reference audio.'
        : 'अवधी, मैथिली, लखनवी या बंबइया लहज़े की अनूठी आवाज़ों को मात्र 30 सेकंड के नमूने से हूबहू क्लोन करें।',
      metric: 'High Timbre Fidelity',
    },
    {
      icon: Shield,
      title: lang === 'en' ? 'Sovereign Indic Data & DPDP Compliance' : 'भारत संप्रभु डेटा एवं DPDP अनुपालन',
      badge: 'Enterprise Security',
      badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
      description: lang === 'en'
        ? 'Data stays strictly inside Indian borders with full compliance to the Digital Personal Data Protection Act 2023. Air-gapped VPC and on-prem deployments available.'
        : 'भारत के डिजिटल पर्सनल डेटा प्रोटेक्शन एक्ट 2023 के तहत पूर्ण डेटा संप्रभुता। बैंकों और सुरक्षा-संवेदनशील संस्थानों हेतु ऑन-प्रेम विकल्प।',
      metric: 'ISO 27001 & SOC 2 Ready',
    },
  ];

  return (
    <section id="features" className="py-20 md:py-28 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-orange-500/10 text-orange-400 border border-orange-500/20 mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>{lang === 'en' ? 'Neural Innovations' : 'तकनीकी नवाचार'}</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight mb-4">
            {lang === 'en' ? (
              <>
                Engineered for the Phonetics of <span className="text-gradient-saffron">Bharat.</span>
              </>
            ) : (
              <>
                भारतीय ध्वन्यात्मकता हेतु विशेष रूप से <span className="text-gradient-saffron">निर्मित।</span>
              </>
            )}
          </h2>
          <p className="text-base sm:text-lg text-slate-300">
            {lang === 'en'
              ? 'Why generic global speech models sound robotic in Hindi, and how Dhwani delivers true linguistic authenticity.'
              : 'वैश्विक मॉडल हिंदी में क्यों लड़खड़ाते हैं, और ध्वनि AI कैसे जीवंत अभिव्यक्ति प्रदान करता है।'}
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuresList.map((feat, index) => {
            const Icon = feat.icon;
            return (
              <div
                key={index}
                className="glass-panel p-7 rounded-2xl border border-white/10 hover:border-orange-500/40 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-500/5"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-900 to-slate-800 border border-white/10 flex items-center justify-center text-orange-400 group-hover:scale-110 group-hover:text-amber-300 transition-all">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${feat.badgeColor}`}>
                      {feat.badge}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg sm:text-xl text-white mb-2.5 group-hover:text-orange-200 transition-colors">
                    {feat.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                    {feat.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs">
                  <span className="font-mono text-slate-400">{feat.metric}</span>
                  <button
                    onClick={onOpenApiKeyModal}
                    className="text-orange-400 group-hover:text-orange-300 font-semibold inline-flex items-center gap-1 transition-colors"
                  >
                    <span>{lang === 'en' ? 'Learn' : 'देखें'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Deep Architectural Breakdown Bar */}
        <div className="mt-14 glass-panel p-6 sm:p-8 rounded-2xl border border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
            <div className="lg:col-span-2">
              <span className="text-xs font-mono uppercase tracking-wider text-orange-400 font-bold block mb-1">
                ARCHITECTURAL BENCHMARK HIGHLIGHT
              </span>
              <h4 className="font-display font-bold text-xl text-white mb-2">
                Unified Devanagari Grapheme-to-Phoneme (G2P) Neural Pipeline
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Unlike traditional pipeline architectures that stitch separate text normalization and vocoder steps, Dhwani AI runs end-to-end continuous mel-spectrogram diffusion directly conditioned on Devanagari acoustic tokens.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 justify-end">
              <div className="p-3 rounded-xl bg-slate-900/80 border border-white/10 text-center">
                <span className="text-[11px] text-slate-400 block">End-to-End Latency</span>
                <span className="font-mono font-bold text-lg text-emerald-400">118ms TTFA</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/80 border border-white/10 text-center">
                <span className="text-[11px] text-slate-400 block">Indic Accent Consistency</span>
                <span className="font-mono font-bold text-lg text-amber-400">99.4% Match</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
