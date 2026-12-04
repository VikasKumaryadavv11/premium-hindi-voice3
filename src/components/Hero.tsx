import React, { useState } from 'react';
import { Play, Sparkles, ArrowRight, Radio, Flame, UploadCloud } from 'lucide-react';
import { AudioVisualizer } from './AudioVisualizer';

interface HeroProps {
  onOpenApiKeyModal: () => void;
  lang: 'en' | 'hi';
}

export const Hero: React.FC<HeroProps> = ({ onOpenApiKeyModal: _onOpenApiKeyModal, lang }) => {
  const [selectedVoice, setSelectedVoice] = useState<'vikram' | 'aarav' | 'kabir'>('vikram');
  const [speed, setSpeed] = useState(0.98);
  const [selectedEmotion, setSelectedEmotion] = useState('Deep Narrative');

  const heroVoices = [
    {
      id: 'vikram',
      name: 'Vikram (विक्रम)',
      tag: 'Reference Matched Indian Male',
      role: 'Deep Baritone • Video Calibrated',
      text: 'Good evening. This is the calibrated Indian male voice, synthesized directly from the reference video with natural chest depth, authentic pauses, and zero robotic monotone.',
    },
    {
      id: 'aarav',
      name: 'Aarav (आरव)',
      tag: 'National Broadcaster',
      role: 'Classical Hindi & News',
      text: 'नमस्ते। भारतीय अंतरिक्ष अनुसंधान संगठन ने आज एक नया ऐतिहासिक कीर्तिमान स्थापित किया है। यह सफलता हमारे वैज्ञानिकों की वर्षों की अटूट तपस्या का फल है।',
    },
    {
      id: 'kabir',
      name: 'Kabir (कबीर)',
      tag: 'Conversational Indian Male',
      role: 'Tech Podcast & Hinglish',
      text: 'Hey friends! Aaj hum discuss kar rahe hain Indian voice technology ke baare mein. Traditional robotic voices are completely outdated, aur ab aap paayenge genuine human depth.',
    },
  ];

  const currentVoiceObj = heroVoices.find((v) => v.id === selectedVoice) || heroVoices[0];

  const handleOpenTextInput = () => {
    document.getElementById('studio')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative pt-8 pb-20 md:pt-14 md:pb-28 overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] md:w-[900px] h-[450px] bg-gradient-to-tr from-orange-600/20 via-amber-500/15 to-purple-600/10 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-10 right-5 w-72 h-72 bg-cyan-500/10 blur-[90px] rounded-full pointer-events-none -z-10" />

      {/* Subtle Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none -z-10"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)`,
          backgroundSize: '36px 36px'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Pill Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-orange-500/30 shadow-lg shadow-orange-500/10 mb-6 backdrop-blur-md">
            <span className="flex h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
            <span className="text-xs font-semibold text-orange-300 tracking-wide uppercase">
              {lang === 'en' ? 'Voice Speak AI • Natural Indian Speech Model' : 'वॉइस स्पीक AI • सजीव भारतीय वाणी मॉडल'}
            </span>
            <span className="text-slate-600">•</span>
            <span className="text-xs text-slate-300 font-hindi flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              108Hz Deep Baritone
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[1.1] text-white mb-6">
            {lang === 'en' ? (
              <>
                Voice Speak.{' '}
                <span className="text-gradient-brand">
                  Realistic Indian Voice AI.
                </span>
              </>
            ) : (
              <>
                वॉइस स्पीक AI,{' '}
                <span className="text-gradient-brand">
                  सजीव भारतीय पुरुष एवं स्त्री वाणी।
                </span>
              </>
            )}
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-3xl font-normal leading-relaxed mb-8">
            {lang === 'en' ? (
              <>
                Synthesize hyper-realistic, human-like Indian speech in <strong className="text-white font-medium">Hindi & Indian English</strong> with deep chest resonance, natural breathing pauses, and reference video style matching. Powered directly by the Voice Speak neural model.
              </>
            ) : (
              <>
                संदर्भ वीडियो के सुर, गहराई, भारतीय लहजे, गति और स्वाभाविक सांसों से संरेखित सजीव हिंदी व अंग्रेज़ी वाणी उत्पन्न करें।
              </>
            )}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-3.5 w-full sm:w-auto mb-14">
            <a
              href="#studio"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-400 hover:to-amber-500 text-white font-semibold text-base shadow-xl shadow-orange-500/25 hover:shadow-orange-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2 group"
            >
              <span>{lang === 'en' ? 'Start Generating Speech' : 'वाणी उत्पन्न करना शुरू करें'}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#reference-matcher"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 hover:text-white font-semibold text-base border border-white/10 hover:border-orange-500/30 transition-all flex items-center justify-center gap-2"
            >
              <UploadCloud className="w-4 h-4 text-orange-400" />
              <span>{lang === 'en' ? 'Upload Reference Video' : 'संदर्भ वीडियो मैच करें'}</span>
            </a>
          </div>
        </div>

        {/* HERO INTERACTIVE QUICK-PLAY CARD */}
        <div className="relative max-w-3xl mx-auto">
          {/* Decorative outer glow ring */}
          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-orange-500/30 via-amber-500/20 to-purple-500/30 blur-lg opacity-75" />

          <div className="relative rounded-2xl glass-panel p-5 sm:p-7 border border-white/15 shadow-2xl backdrop-blur-2xl">
            {/* Header of Quick Card */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                  {lang === 'en' ? 'Voice Speak AI Model' : 'वॉइस स्पीक AI मॉडल'}
                </span>
                <span className="text-[11px] px-2 py-0.5 rounded bg-orange-500/15 border border-orange-500/30 text-orange-300 font-mono">
                  108Hz • Non-Robotic
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Radio className="w-3.5 h-3.5 text-emerald-400" />
                <span>Chest Formant 92%</span>
                <span>•</span>
                <span>48 kHz</span>
              </div>
            </div>

            {/* Voice Persona Selector Pills */}
            <div className="my-4">
              <div className="text-xs font-medium text-slate-400 mb-2.5 flex items-center justify-between">
                <span>{lang === 'en' ? 'Select Indian Voice Model:' : 'भारतीय आवाज़ चुनें:'}</span>
                <span className="text-amber-400 text-[11px]">{currentVoiceObj.role}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {heroVoices.map((voice) => {
                  const isSelected = selectedVoice === voice.id;
                  return (
                    <button
                      key={voice.id}
                      onClick={() => setSelectedVoice(voice.id as 'vikram' | 'aarav' | 'kabir')}
                      className={`px-3 py-2.5 rounded-xl text-left border transition-all flex items-center justify-between ${
                        isSelected
                          ? 'bg-gradient-to-r from-orange-500/20 to-amber-500/10 border-orange-500/60 shadow-md shadow-orange-500/10 text-white'
                          : 'bg-slate-900/60 border-white/5 hover:border-white/15 text-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold ${
                            isSelected
                              ? 'bg-gradient-to-br from-orange-500 to-amber-600 text-white shadow-sm'
                              : 'bg-slate-800 text-slate-300'
                          }`}
                        >
                          {voice.name[0]}
                        </div>
                        <div>
                          <div className="text-xs font-bold text-white">{voice.name}</div>
                          <div className="text-[10px] text-slate-400 truncate max-w-[120px]">{voice.tag}</div>
                        </div>
                      </div>
                      {isSelected && (
                        <div className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Script Display Box */}
            <div className="relative rounded-xl bg-[#06080e]/90 p-4 border border-white/5 my-3">
              <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1.5">
                <span className="text-orange-400/90 font-medium">Acoustic Reference Sample</span>
                <span className="font-mono">{currentVoiceObj.text.length} chars</span>
              </div>
              <p className="text-base sm:text-lg text-slate-100 leading-relaxed font-normal">
                "{currentVoiceObj.text}"
              </p>
            </div>

            {/* Audio Waveform Visualizer */}
            <div className="rounded-xl bg-slate-900/50 p-2.5 border border-white/5 my-3">
              <AudioVisualizer
                isPlaying={false}
                frequencyData={[]}
                progressPercent={0}
                accentColor="orange"
                height={42}
              />
            </div>

            {/* Controls Bar: Play/Pause, Speed, Emotion Pill */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-2">
                <button
                  onClick={handleOpenTextInput}
                  className="px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition-all shadow-lg bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-400 hover:to-amber-500 text-white shadow-orange-500/25"
                >
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>{lang === 'en' ? 'Use Text Input Below' : 'नीचे टेक्स्ट लिखें'}</span>
                  </>
                </button>

                {/* Speed selector */}
                <div className="flex items-center bg-slate-900 rounded-lg p-1 border border-white/10 text-xs">
                  {[0.9, 1.0, 1.15].map((s) => (
                    <button
                      key={s}
                      onClick={() => setSpeed(s)}
                      className={`px-2 py-1 rounded text-[11px] font-mono transition-colors ${
                        speed === s
                          ? 'bg-orange-500/20 text-orange-300 font-semibold'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {s}x
                    </button>
                  ))}
                </div>
              </div>

              {/* Emotion Selector Pill */}
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden sm:inline text-slate-400">{lang === 'en' ? 'Emotion:' : 'भाव:'}</span>
                <select
                  value={selectedEmotion}
                  onChange={(e) => setSelectedEmotion(e.target.value)}
                  className="bg-slate-900/90 text-xs text-orange-300 border border-white/10 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-orange-500"
                >
                  <option value="Deep Narrative">Deep Narrative</option>
                  <option value="Authoritative / News">Authoritative / News</option>
                  <option value="Warm Storyteller">Warm Storyteller</option>
                  <option value="Inspiring / Energetic">Inspiring / Tech</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* METRICS & CREDIBILITY STRIP */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          <div className="glass-panel p-5 rounded-xl border border-white/10 text-center hover:border-orange-500/30 transition-colors">
            <div className="font-display font-extrabold text-2xl sm:text-3xl text-gradient-saffron mb-1">
              Voice Speak
            </div>
            <div className="text-xs font-semibold text-slate-200">
              {lang === 'en' ? 'Official Model Active' : 'सक्रिय AI मॉडल'}
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">
              Live Neural Audio
            </div>
          </div>

          <div className="glass-panel p-5 rounded-xl border border-white/10 text-center hover:border-cyan-500/30 transition-colors">
            <div className="font-display font-extrabold text-2xl sm:text-3xl text-cyan-400 mb-1">
              108 Hz
            </div>
            <div className="text-xs font-semibold text-slate-200">
              {lang === 'en' ? 'Deep Chest Resonance' : 'गंभीर बैरिटोन पिच'}
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">
              Authentic Indian Male
            </div>
          </div>

          <div className="glass-panel p-5 rounded-xl border border-white/10 text-center hover:border-purple-500/30 transition-colors">
            <div className="font-display font-extrabold text-2xl sm:text-3xl text-purple-400 mb-1">
              520 ms
            </div>
            <div className="text-xs font-semibold text-slate-200">
              {lang === 'en' ? 'Natural Human Pauses' : 'स्वाभाविक सांस एवं विराम'}
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">
              Zero Robotic Stutter
            </div>
          </div>

          <div className="glass-panel p-5 rounded-xl border border-white/10 text-center hover:border-emerald-500/30 transition-colors">
            <div className="font-display font-extrabold text-2xl sm:text-3xl text-emerald-400 mb-1">
              MP3 & WAV
            </div>
            <div className="text-xs font-semibold text-slate-200">
              {lang === 'en' ? 'True 128k MP3 Export' : 'उच्च गुणवत्ता MP3 डाउनलोड'}
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">
              Lossless Master Audio
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
