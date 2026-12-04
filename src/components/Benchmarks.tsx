import React from 'react';
import { CheckCircle2, TrendingUp, Award } from 'lucide-react';
import { BENCHMARKS } from '../data/voices';

interface BenchmarksProps {
  lang: 'en' | 'hi';
}

export const Benchmarks: React.FC<BenchmarksProps> = ({ lang }) => {
  return (
    <section id="benchmarks" className="py-20 md:py-28 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>{lang === 'en' ? 'Verified Performance' : 'सत्यापित सूचकांक'}</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight mb-4">
            {lang === 'en' ? (
              <>
                Double-Blind Benchmarks. <span className="text-gradient-cyan">Proven Superiority.</span>
              </>
            ) : (
              <>
                स्वतंत्र परीक्षणों में प्रमाणित। <span className="text-gradient-cyan">सर्वश्रेष्ठ परिणाम।</span>
              </>
            )}
          </h2>
          <p className="text-base text-slate-300">
            {lang === 'en'
              ? 'Evaluated by 500+ native speakers across 8 Hindi-speaking states against leading global cloud providers.'
              : 'प्रमुख वैश्विक क्लाउड प्रदाताओं के मुकाबले 500+ मूल हिंदी भाषियों द्वारा मूल्यांकित।'}
          </p>
        </div>

        {/* Benchmark Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-12">
          {BENCHMARKS.map((item, idx) => {
            const isDhwaniLeader = item.isHigherBetter
              ? item.dhwani > item.providerA && item.dhwani > item.providerB
              : item.dhwani < item.providerA && item.dhwani < item.providerB;

            return (
              <div
                key={idx}
                className="glass-panel p-6 sm:p-7 rounded-2xl border border-white/10 hover:border-cyan-500/30 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold text-base text-white">{item.metric}</h3>
                    {isDhwaniLeader && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        Industry #1
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 mb-6">{item.description}</p>

                  {/* Visual Bar Comparison */}
                  <div className="space-y-3">
                    {/* Dhwani */}
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-bold text-orange-400 flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-orange-400" />
                          Dhwani-3.5 Turbo (Indic)
                        </span>
                        <span className="font-mono font-bold text-white">
                          {item.dhwani} {item.unit}
                        </span>
                      </div>
                      <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-orange-500 to-amber-400 h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${
                              item.isHigherBetter
                                ? (item.dhwani / (item.metric.includes('MOS') ? 5 : 100)) * 100
                                : 100 - (item.dhwani / 500) * 100
                            }%`,
                          }}
                        />
                      </div>
                    </div>

                    {/* Google Cloud */}
                    <div>
                      <div className="flex justify-between text-xs mb-1 text-slate-400">
                        <span>Google Cloud Indic TTS</span>
                        <span className="font-mono">
                          {item.providerA} {item.unit}
                        </span>
                      </div>
                      <div className="w-full bg-slate-800/80 rounded-full h-1.5 overflow-hidden">
                        <div
                          className="bg-slate-600 h-full rounded-full"
                          style={{
                            width: `${
                              item.isHigherBetter
                                ? (item.providerA / (item.metric.includes('MOS') ? 5 : 100)) * 100
                                : 100 - (item.providerA / 500) * 100
                            }%`,
                          }}
                        />
                      </div>
                    </div>

                    {/* Microsoft Azure */}
                    <div>
                      <div className="flex justify-between text-xs mb-1 text-slate-400">
                        <span>Microsoft Azure Neural</span>
                        <span className="font-mono">
                          {item.providerC} {item.unit}
                        </span>
                      </div>
                      <div className="w-full bg-slate-800/80 rounded-full h-1.5 overflow-hidden">
                        <div
                          className="bg-slate-600 h-full rounded-full"
                          style={{
                            width: `${
                              item.isHigherBetter
                                ? (item.providerC / (item.metric.includes('MOS') ? 5 : 100)) * 100
                                : 100 - (item.providerC / 500) * 100
                            }%`,
                          }}
                        />
                      </div>
                    </div>

                    {/* AWS Polly */}
                    <div>
                      <div className="flex justify-between text-xs mb-1 text-slate-400">
                        <span>AWS Polly (Hindi)</span>
                        <span className="font-mono">
                          {item.providerB} {item.unit}
                        </span>
                      </div>
                      <div className="w-full bg-slate-800/80 rounded-full h-1.5 overflow-hidden">
                        <div
                          className="bg-slate-600 h-full rounded-full"
                          style={{
                            width: `${
                              item.isHigherBetter
                                ? (item.providerB / (item.metric.includes('MOS') ? 5 : 100)) * 100
                                : 100 - (item.providerB / 500) * 100
                            }%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Delta Advantage:</span>
                  <span className="font-bold text-emerald-400 font-mono">
                    {item.isHigherBetter
                      ? `+${Math.round(((item.dhwani - item.providerA) / item.providerA) * 100)}% Naturalness`
                      : `2.9x Lower Latency`}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Methodology Note */}
        <div className="max-w-4xl mx-auto p-4 rounded-xl bg-slate-900/60 border border-white/10 text-xs text-slate-400 flex items-center gap-3">
          <TrendingUp className="w-5 h-5 text-cyan-400 shrink-0" />
          <span>
            {lang === 'en'
              ? 'Testing methodology adheres to ITU-T P.800 audio standards. Evaluators judged 2,400 audio samples covering Devanagari literature, Hinglish dialogue, numerical sequences, and banking terminology.'
              : 'परीक्षण पद्धति ITU-T P.800 ऑडियो मानकों के अनुरूप है। 2,400 ऑडियो नमूनों पर देवनागरी साहित्य, हिंग्लिश संवाद, और बैंकिंग शब्दावली का सटीक मूल्यांकन किया गया।'}
          </span>
        </div>
      </div>
    </section>
  );
};
