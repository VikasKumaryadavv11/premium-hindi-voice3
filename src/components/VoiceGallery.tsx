import React, { useState } from 'react';
import { Play, Sparkles, Mic2 } from 'lucide-react';
import { VOICE_PERSONAS } from '../data/voices';

interface VoiceGalleryProps {
  lang: 'en' | 'hi';
  onOpenApiKeyModal: () => void;
}

export const VoiceGallery: React.FC<VoiceGalleryProps> = ({ lang, onOpenApiKeyModal }) => {
  const [filterGender, setFilterGender] = useState<'all' | 'male' | 'female'>('all');

  const filteredVoices = VOICE_PERSONAS.filter((v) => {
    if (filterGender === 'all') return true;
    return v.gender === filterGender;
  });

  const handleUseVoiceInStudio = () => {
    document.getElementById('studio')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="voices" className="py-20 md:py-28 border-t border-white/5 bg-[#080b13]/80 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-orange-500/10 text-orange-400 border border-orange-500/20 mb-3">
              <Mic2 className="w-3.5 h-3.5" />
              <span>{lang === 'en' ? 'Voice Gallery' : 'हिंदी स्वर दीर्घा'}</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight mb-2">
              {lang === 'en' ? (
                <>
                  Crafted for Every <span className="text-gradient-saffron">Indian Story & Brand.</span>
                </>
              ) : (
                <>
                  हर भारतीय कहानी और ब्रांड हेतु <span className="text-gradient-saffron">समर्पित स्वर।</span>
                </>
              )}
            </h2>
            <p className="text-sm text-slate-300 max-w-xl">
              {lang === 'en'
                ? 'From deep classical baritones to upbeat creator Hinglish. Every voice is synthesized via the Voice Speak neural model.'
                : 'गंभीर शास्त्रीय उद्घोषणा से लेकर युवा हिंग्लिश तक। प्रत्येक स्वर भारतीय भावों के साथ अनुकूलित।'}
            </p>
          </div>

          {/* Gender Filter Pills */}
          <div className="flex items-center gap-2 bg-slate-900/90 p-1.5 rounded-xl border border-white/10 self-start md:self-auto">
            <button
              onClick={() => setFilterGender('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filterGender === 'all'
                  ? 'bg-orange-500 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {lang === 'en' ? 'All Voices' : 'सभी स्वर'}
            </button>
            <button
              onClick={() => setFilterGender('male')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filterGender === 'male'
                  ? 'bg-orange-500 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {lang === 'en' ? 'Male (पुरुष)' : 'पुरुष'}
            </button>
            <button
              onClick={() => setFilterGender('female')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filterGender === 'female'
                  ? 'bg-orange-500 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {lang === 'en' ? 'Female (स्त्री)' : 'स्त्री'}
            </button>
          </div>
        </div>

        {/* Studio Montage Visual Banner */}
        <div className="relative rounded-2xl overflow-hidden mb-12 border border-white/10 max-h-56">
          <img
            src="/images/hindi-voice-personas.jpg"
            alt="Voice Speak AI Studio"
            className="w-full h-56 object-cover object-center opacity-40 hover:opacity-50 transition-opacity"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080b13] via-[#080b13]/60 to-transparent flex items-end p-6">
            <div className="flex flex-wrap items-center justify-between w-full gap-4">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  Voice Speak AI Neural Engine Active
                </span>
              </div>
              <span className="text-xs text-orange-300 font-mono">
                Authentic Indian Accents • 48 kHz Ultra Lossless
              </span>
            </div>
          </div>
        </div>

        {/* Voices Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVoices.map((voice) => {
            return (
              <div
                key={voice.id}
                className={`glass-panel p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between ${
                  'border-white/10 hover:border-orange-500/30'
                }`}
              >
                <div>
                  {/* Top Bar with Avatar and Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-11 h-11 rounded-xl bg-gradient-to-br ${voice.avatarColor} flex items-center justify-center text-white font-bold text-base shadow-md`}
                      >
                        {voice.name[0]}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h3 className="font-display font-bold text-lg text-white">
                            {voice.name}
                          </h3>
                          <span className="font-hindi text-sm font-semibold text-orange-400">
                            ({voice.hindiName})
                          </span>
                        </div>
                        <span className="text-xs text-slate-400 block -mt-0.5">
                          {voice.tone}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${voice.avatarBg}`}
                    >
                      {voice.badge}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    {voice.description}
                  </p>

                  {/* Hindi Sample Quote Box */}
                  <div className="p-3 rounded-xl bg-[#06080e]/90 border border-white/5 mb-4">
                    <span className="text-[10px] uppercase tracking-wider text-slate-500 block mb-1">
                      {lang === 'en' ? 'Sample Hindi Line:' : 'हिंदी नमूना:'}
                    </span>
                    <p className="font-hindi text-xs sm:text-sm text-amber-100/90 leading-relaxed">
                      "{voice.sampleTextHindi}"
                    </p>
                  </div>
                </div>

                {/* Bottom Controls */}
                <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                  <div className="text-[11px] text-slate-400">
                    <span className="font-hindi text-orange-300">{voice.dialect}</span>
                  </div>

                  <button
                    onClick={handleUseVoiceInStudio}
                    className="px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-400 hover:to-amber-500 text-white shadow-md shadow-orange-500/20"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Use in Studio</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Custom Voice Request Banner */}
        <div className="mt-12 p-6 rounded-2xl glass-panel border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-10 h-10 rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-white">
                {lang === 'en' ? 'Need a Dedicated Celebrity or Brand Voice?' : 'क्या आपको सेलिब्रिटी या ब्रांड स्वर चाहिए?'}
              </h4>
              <p className="text-xs text-slate-400">
                We custom-train exclusive neural Hindi models with the Voice Speak model architecture for media houses and corporate brands.
              </p>
            </div>
          </div>
          <button
            onClick={onOpenApiKeyModal}
            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs border border-white/10 hover:border-orange-500/30 whitespace-nowrap transition-colors"
          >
            Voice Speak Settings →
          </button>
        </div>
      </div>
    </section>
  );
};
