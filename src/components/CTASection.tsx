import React, { useState } from 'react';
import { ArrowRight, Key, Sparkles, Copy, Check, ShieldCheck, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';

interface CTASectionProps {
  lang: 'en' | 'hi';
  onOpenEnterpriseModal: () => void;
}

export const CTASection: React.FC<CTASectionProps> = ({ lang, onOpenEnterpriseModal }) => {
  const [apiKey, setApiKey] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const handleGenerateKey = () => {
    const activeKey = 'Configure VOICE_SPEAK_API_KEY in your server environment';
    setApiKey(activeKey);

    // Fire festive confetti
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#f97316', '#fbbf24', '#f43f5e', '#38bdf8'],
      });
    } catch {
      // safe fallback
    }
  };

  const handleCopyKey = () => {
    if (apiKey) {
      navigator.clipboard.writeText(apiKey);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section className="py-24 relative overflow-hidden">
      {/* High-intensity ambient radiant glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] md:w-[1000px] h-[500px] bg-gradient-to-r from-orange-600/30 via-rose-600/20 to-purple-600/25 blur-[140px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl glass-panel p-8 sm:p-14 border border-white/20 shadow-2xl backdrop-blur-2xl overflow-hidden text-center">
          {/* Subtle background circuit lines */}
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-orange-500/20 rounded-full blur-2xl pointer-events-none" />

          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-300 text-xs font-bold uppercase tracking-wider mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{lang === 'en' ? 'Start In 60 Seconds' : 'मात्र 60 सेकंड में प्रारंभ करें'}</span>
          </div>

          {/* Headline */}
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl text-white tracking-tight leading-tight max-w-3xl mx-auto mb-6">
            {lang === 'en' ? (
              <>
                Bring the Authentic Voice of Bharat to Your{' '}
                <span className="text-gradient-brand">Products Today.</span>
              </>
            ) : (
              <>
                आज ही अपने उत्पादों में जोड़ें{' '}
                <span className="text-gradient-brand">सजीव भारतीय वाणी।</span>
              </>
            )}
          </h2>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
            {lang === 'en'
              ? 'Join over 120+ Indian platforms synthesizing millions of nuanced Devanagari & Hinglish sentences every single day.'
              : 'भारत के 120+ प्रमुख ऐप्स और संस्थाओं से जुड़ें जो प्रतिदिन लाखों शब्दों का सजीव उच्चारण कर रहे हैं।'}
          </p>

          {/* Instant API Key Sandbox Box */}
          <div className="max-w-xl mx-auto p-4 sm:p-5 rounded-2xl bg-[#06080e]/95 border border-white/10 mb-8 shadow-inner">
            {apiKey ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-emerald-400 font-semibold">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Instant Sandbox Key Active (10,000 Free Chars Loaded)
                  </span>
                  <span className="text-slate-500 font-mono">Mumbai ap-south-1</span>
                </div>

                <div className="flex items-center gap-2 bg-slate-950 p-2.5 rounded-xl border border-white/10">
                  <Key className="w-4 h-4 text-orange-400 shrink-0 ml-1" />
                  <code className="text-xs sm:text-sm font-mono text-amber-200 truncate flex-1 text-left">
                    {apiKey}
                  </code>
                  <button
                    onClick={handleCopyKey}
                    className="px-3 py-1.5 rounded-lg bg-orange-500 hover:bg-orange-400 text-white text-xs font-bold transition-colors flex items-center gap-1 shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="text-[11px] text-slate-400 text-left">
                  Paste this key into your header: <code className="text-slate-300">Authorization: Bearer {apiKey.slice(0, 16)}...</code>
                </p>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-left">
                  <div className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Key className="w-3.5 h-3.5 text-orange-400" />
                    <span>Instant Free Developer Key</span>
                  </div>
                  <span className="text-[11px] text-slate-400">
                    No credit card required • 10,000 test characters included
                  </span>
                </div>
                <button
                  onClick={handleGenerateKey}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-400 hover:to-amber-500 text-white font-bold text-xs shadow-lg shadow-orange-500/20 whitespace-nowrap transition-all"
                >
                  Generate Free Key Now →
                </button>
              </div>
            )}
          </div>

          {/* Secondary Actions */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onOpenEnterpriseModal}
              className="px-6 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-white font-semibold text-sm border border-white/10 hover:border-orange-500/30 transition-all flex items-center gap-2"
            >
              <span>Schedule Enterprise Demo</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Trust Guarantees */}
          <div className="mt-10 pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>India DPDP Act 2023 Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Sub-120ms Edge Streaming</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-cyan-400" />
              <span>Commercial Rights Included</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
