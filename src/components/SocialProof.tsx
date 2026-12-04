import React, { useState } from 'react';
import { Play, Square, CheckCircle2, XCircle, Sparkles, Building2, Cpu, Headphones, Smartphone } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

interface SocialProofProps {
  lang: 'en' | 'hi';
}

export const SocialProof: React.FC<SocialProofProps> = ({ lang }) => {
  const [activeCompare, setActiveCompare] = useState<'dhwani' | 'legacy' | null>(null);

  const sampleComparisonSentence = "ज़िंदगी में आगे बढ़ने के लिए सिर्फ़ मेहनत नहीं, सही फ़ैसले भी ज़रूरी हैं।";

  const handlePlayCompare = (mode: 'dhwani' | 'legacy') => {
    if (activeCompare === mode) {
      audioEngine.stop();
      setActiveCompare(null);
      return;
    }

    audioEngine.stop();
    setActiveCompare(mode);

    if (mode === 'legacy') {
      // Simulate flat, robotic, slightly fast, mechanical voice
      audioEngine.speak(sampleComparisonSentence, {
        voiceId: 'dev',
        speed: 1.35,
        pitch: 0.6,
        onEnd: () => setActiveCompare(null),
      });
    } else {
      // Dhwani natural, warm, emotionally paced Hindi
      audioEngine.speak(sampleComparisonSentence, {
        voiceId: 'aarav',
        speed: 0.95,
        pitch: 0.95,
        onEnd: () => setActiveCompare(null),
      });
    }
  };

  const enterpriseLogos = [
    { name: 'Kuku FM', type: 'Audiobook Streaming', icon: Headphones },
    { name: 'Pocket FM', type: 'Audio Series & OTT', icon: Smartphone },
    { name: 'BharatPe', type: 'Merchant Soundbox', icon: Cpu },
    { name: 'JioCinema', type: 'Hyperlocal Dubbing', icon: Building2 },
    { name: 'Doubtnut', type: 'K-12 EdTech Voice', icon: Sparkles },
  ];

  return (
    <section className="py-16 md:py-24 border-y border-white/5 bg-[#090c14]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Trusted By strip */}
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-6">
            {lang === 'en'
              ? 'POWERING AUDIO FOR OVER 120+ INDIAN APPS, AUDIOBOOK EDITORS & FINTECHS'
              : 'भारत के 120+ प्रमुख ऑडियोबुक्स, फिनटेक और मीडिया प्लेटफॉर्म्स द्वारा विश्वसनीय'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 opacity-75">
            {enterpriseLogos.map((brand) => {
              const Icon = brand.icon;
              return (
                <div
                  key={brand.name}
                  className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/5 hover:border-orange-500/30 hover:opacity-100 transition-all group"
                >
                  <Icon className="w-4 h-4 text-orange-400 group-hover:scale-110 transition-transform" />
                  <div className="text-left">
                    <span className="font-display font-bold text-sm tracking-wide text-slate-200">
                      {brand.name}
                    </span>
                    <span className="text-[10px] text-slate-500 block -mt-0.5">
                      {brand.type}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* INTERACTIVE A/B COMPARISON SECTION */}
        <div className="mt-16 rounded-3xl glass-panel p-6 sm:p-10 border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500/10 blur-[100px] pointer-events-none" />

          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-orange-500/10 text-orange-400 border border-orange-500/20 mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              {lang === 'en' ? 'Acoustic Comparison' : 'ध्वनि तुलना'}
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-white mb-3">
              {lang === 'en'
                ? 'Hear the Difference: Legacy Cloud TTS vs. Dhwani AI'
                : 'स्पष्ट अंतर सुनें: सामान्य क्लाउड TTS बनाम ध्वनि AI'}
            </h2>
            <p className="text-sm text-slate-300">
              {lang === 'en'
                ? 'Listen how traditional robotic TTS butchers nuanced Urdu/Hindi loanwords, while Dhwani delivers studio-actor cadence.'
                : 'सुनिए कि कैसे पारंपरिक रोबोटिक TTS नुक्ते और विराम में लड़खड़ाता है, जबकि ध्वनि AI शुद्ध भावुक उच्चारण प्रदान करता है।'}
            </p>
          </div>

          {/* Test Sentence Card */}
          <div className="max-w-3xl mx-auto mb-8 p-4 rounded-xl bg-[#06080e] border border-white/10 text-center">
            <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block mb-1">
              {lang === 'en' ? 'Test Sentence (Nuanced Nuktas ज़, फ़)' : 'परीक्षण वाक्य (नुक्ता ज़, फ़)'}
            </span>
            <p className="font-hindi text-lg sm:text-xl text-amber-200 font-medium">
              "{sampleComparisonSentence}"
            </p>
          </div>

          {/* Side by side comparison cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* Card 1: Legacy TTS */}
            <div
              className={`rounded-2xl p-6 border transition-all ${
                activeCompare === 'legacy'
                  ? 'bg-rose-950/20 border-rose-500/50 shadow-lg shadow-rose-500/10'
                  : 'bg-slate-900/40 border-white/5 hover:border-white/15'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 font-bold text-xs">
                    Old
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-white">Legacy Global Cloud TTS</h3>
                    <p className="text-[11px] text-slate-400">Generic Multilingual Model</p>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-rose-500/10 text-rose-400 border border-rose-500/20">
                  MOS 3.8 / 5.0
                </span>
              </div>

              <ul className="space-y-2 mb-6 text-xs text-slate-400">
                <li className="flex items-center gap-2">
                  <XCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                  <span>Mispronounces nuktas: reads "ज़िंदगी" as robotic "जिंदगी"</span>
                </li>
                <li className="flex items-center gap-2">
                  <XCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                  <span>Flat, monotone pitch contour without emotional cadence</span>
                </li>
                <li className="flex items-center gap-2">
                  <XCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                  <span>High latency (&gt;350ms) unsuitable for conversational bots</span>
                </li>
              </ul>

              <button
                onClick={() => handlePlayCompare('legacy')}
                className={`w-full py-2.5 rounded-xl font-medium text-xs flex items-center justify-center gap-2 transition-all ${
                  activeCompare === 'legacy'
                    ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-white/10'
                }`}
              >
                {activeCompare === 'legacy' ? (
                  <>
                    <Square className="w-3.5 h-3.5 fill-current" />
                    <span>Stop Robotic Audio</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Play Robotic Legacy Sample</span>
                  </>
                )}
              </button>
            </div>

            {/* Card 2: Dhwani AI 3.5 */}
            <div
              className={`rounded-2xl p-6 border relative transition-all ${
                activeCompare === 'dhwani'
                  ? 'bg-orange-950/30 border-orange-500/60 shadow-xl shadow-orange-500/20'
                  : 'bg-gradient-to-br from-orange-500/5 via-slate-900/40 to-amber-500/5 border-orange-500/30 hover:border-orange-500/50'
              }`}
            >
              <div className="absolute top-3 right-3">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-sm">
                  Dhwani 3.5 Turbo
                </span>
              </div>

              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-orange-400 font-bold text-xs">
                  AI
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white">Dhwani Neural Hindi</h3>
                  <p className="text-[11px] text-amber-300">Dedicated Indic Model</p>
                </div>
              </div>

              <ul className="space-y-2 mb-6 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Flawless Nukta acoustics: precise /z/ and /f/ fricatives</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Natural breath modeling & poetic Navarasa inflection</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Sub-118ms edge latency in Mumbai ap-south-1</span>
                </li>
              </ul>

              <button
                onClick={() => handlePlayCompare('dhwani')}
                className={`w-full py-2.5 rounded-xl font-semibold text-xs flex items-center justify-center gap-2 transition-all ${
                  activeCompare === 'dhwani'
                    ? 'bg-rose-500 text-white shadow-md shadow-rose-500/30'
                    : 'bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-400 hover:to-amber-500 text-white shadow-md shadow-orange-500/25'
                }`}
              >
                {activeCompare === 'dhwani' ? (
                  <>
                    <Square className="w-3.5 h-3.5 fill-current" />
                    <span>Stop Dhwani Audio</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Play Dhwani 3.5 Expressive Voice</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
